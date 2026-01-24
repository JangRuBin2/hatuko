/**
 * Google Sheets Translation Synchronization Script
 *
 * Fetches translations from Google Sheets and generates locale-specific JSON files.
 * Supports nested key structure (e.g., common.loading, dashboard.stats.streak)
 *
 * Usage: npm run translate
 *
 * Required environment variables:
 * - GOOGLE_SPREADSHEET_ID: The ID of the shared Google Sheet
 * - GOOGLE_CLIENT_EMAIL: Service account email
 * - GOOGLE_PRIVATE_KEY: Service account private key
 */

// Load environment variables (try .env.local first, then .env)
require("dotenv").config({ path: ".env.local" });
require("dotenv").config({ path: ".env" });
const { google } = require("googleapis");
const fs = require("fs");
const path = require("path");

// Configuration
const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
const email = process.env.GOOGLE_CLIENT_EMAIL;
const key = process.env.GOOGLE_PRIVATE_KEY;

// Supported locales mapping (column header -> output filename)
const LOCALE_MAPPING = {
  en: "en",
  ko: "ko",
  ja: "ja",
  "zh-CN": "zh-CN",
  "zh-TW": "zh-TW",
  es: "es",
};

const MESSAGES_DIR = path.join(__dirname, "messages");

/**
 * Sets a nested value in an object using dot notation
 * e.g., setNestedValue(obj, "common.loading", "Loading...")
 * creates { common: { loading: "Loading..." } }
 */
function setNestedValue(obj, keyPath, value) {
  const keys = keyPath.split(".");
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!(key in current)) {
      current[key] = {};
    }
    current = current[key];
  }

  current[keys[keys.length - 1]] = value;
}

/**
 * Main function to generate translation files from Google Sheets
 */
async function generateMessages() {
  if (!spreadsheetId || !email || !key) {
    console.error("Missing required environment variables:");
    console.error("- GOOGLE_SPREADSHEET_ID:", spreadsheetId ? "OK" : "MISSING");
    console.error("- GOOGLE_CLIENT_EMAIL:", email ? "OK" : "MISSING");
    console.error("- GOOGLE_PRIVATE_KEY:", key ? "OK" : "MISSING");
    console.error("\nPlease add these to your .env.local file");
    process.exit(1);
  }

  try {
    // Authenticate with Google Sheets API
    const auth = new google.auth.JWT({
      email,
      key: key.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    console.log("Fetching translations from Google Sheets...");

    // Fetch data from the "translations" sheet
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "translations!A:G", // key, en, ko, ja, zh-CN, zh-TW, es
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      console.error("No data found in the spreadsheet");
      process.exit(1);
    }

    // First row is headers
    const headers = rows[0];
    console.log("Headers found:", headers);

    // Find column indices for each locale
    const keyIndex = headers.findIndex(h => h.toLowerCase() === "key");
    if (keyIndex === -1) {
      console.error("'key' column not found in spreadsheet");
      process.exit(1);
    }

    const localeIndices = {};
    for (const [locale, filename] of Object.entries(LOCALE_MAPPING)) {
      const index = headers.findIndex(h => h === locale || h.toLowerCase() === locale.toLowerCase());
      if (index !== -1) {
        localeIndices[filename] = index;
      } else {
        console.warn(`Warning: Column for locale '${locale}' not found`);
      }
    }

    console.log("Locale columns found:", Object.keys(localeIndices));

    // Initialize message objects for each locale
    const messages = {};
    for (const locale of Object.keys(localeIndices)) {
      messages[locale] = {};
    }

    // Process data rows (skip header)
    let processedCount = 0;
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const key = row[keyIndex]?.trim();

      if (!key) continue; // Skip empty keys

      for (const [locale, colIndex] of Object.entries(localeIndices)) {
        const value = row[colIndex] || "";
        if (value) {
          setNestedValue(messages[locale], key, value);
        }
      }
      processedCount++;
    }

    console.log(`Processed ${processedCount} translation keys`);

    // Ensure messages directory exists
    if (!fs.existsSync(MESSAGES_DIR)) {
      fs.mkdirSync(MESSAGES_DIR, { recursive: true });
    }

    // Write JSON files for each locale
    for (const [locale, data] of Object.entries(messages)) {
      const filePath = path.join(MESSAGES_DIR, `${locale}.json`);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
      console.log(`Generated: ${filePath}`);
    }

    console.log("\nTranslation sync completed successfully!");

    // Create backup with today's date
    await copySheetWithTodayName(sheets);

  } catch (error) {
    console.error("Error syncing translations:", error.message);
    if (error.code === 403) {
      console.error("\nPermission denied. Make sure:");
      console.error("1. The service account has access to the spreadsheet");
      console.error("2. Google Sheets API is enabled in your Google Cloud project");
    }
    process.exit(1);
  }
}

/**
 * Creates a backup copy of the translations sheet with today's date
 */
async function copySheetWithTodayName(sheets) {
  try {
    // Get spreadsheet info to find the translations sheet ID
    const spreadsheet = await sheets.spreadsheets.get({
      spreadsheetId,
    });

    const translationsSheet = spreadsheet.data.sheets.find(
      sheet => sheet.properties.title === "translations"
    );

    if (!translationsSheet) {
      console.log("Skipping backup: 'translations' sheet not found");
      return;
    }

    const sheetId = translationsSheet.properties.sheetId;
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    // Check if backup already exists for today
    const existingBackup = spreadsheet.data.sheets.find(
      sheet => sheet.properties.title === today
    );

    if (existingBackup) {
      console.log(`Backup for today (${today}) already exists`);
      return;
    }

    // Copy the sheet
    const copyResponse = await sheets.spreadsheets.sheets.copyTo({
      spreadsheetId,
      sheetId,
      requestBody: {
        destinationSpreadsheetId: spreadsheetId,
      },
    });

    // Rename the copied sheet to today's date
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            updateSheetProperties: {
              properties: {
                sheetId: copyResponse.data.sheetId,
                title: today,
              },
              fields: "title",
            },
          },
        ],
      },
    });

    console.log(`Created backup sheet: ${today}`);
  } catch (error) {
    console.warn("Warning: Could not create backup sheet:", error.message);
  }
}

// Run the script
generateMessages();

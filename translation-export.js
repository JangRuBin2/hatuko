/**
 * Export Translation Files to CSV
 *
 * Exports current JSON translation files to a CSV format
 * that can be imported into Google Sheets.
 *
 * Usage: node translation-export.js
 *
 * Output: translations-export.csv (can be imported to Google Sheets)
 */

const fs = require("fs");
const path = require("path");

const MESSAGES_DIR = path.join(__dirname, "messages");
const OUTPUT_FILE = path.join(__dirname, "translations-export.csv");

const LOCALES = ["en", "ko", "ja", "zh-CN", "zh-TW", "es"];

/**
 * Flattens a nested object to dot notation keys
 * e.g., { common: { loading: "..." } } => { "common.loading": "..." }
 */
function flattenObject(obj, prefix = "") {
  const result = {};

  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      Object.assign(result, flattenObject(value, newKey));
    } else {
      result[newKey] = value;
    }
  }

  return result;
}

/**
 * Escapes a value for CSV format
 */
function escapeCSV(value) {
  if (value === null || value === undefined) return "";
  const str = String(value);
  // If contains comma, newline, or quote, wrap in quotes and escape quotes
  if (str.includes(",") || str.includes("\n") || str.includes('"')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

async function exportTranslations() {
  console.log("Exporting translations to CSV...\n");

  // Load all locale files
  const translations = {};
  const allKeys = new Set();

  for (const locale of LOCALES) {
    const filePath = path.join(MESSAGES_DIR, `${locale}.json`);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(content);
      translations[locale] = flattenObject(data);

      // Collect all keys
      for (const key of Object.keys(translations[locale])) {
        allKeys.add(key);
      }
      console.log(`Loaded: ${locale}.json (${Object.keys(translations[locale]).length} keys)`);
    } else {
      console.warn(`Warning: ${locale}.json not found`);
      translations[locale] = {};
    }
  }

  // Sort keys alphabetically
  const sortedKeys = Array.from(allKeys).sort();

  console.log(`\nTotal unique keys: ${sortedKeys.length}`);

  // Generate CSV content
  const header = ["key", ...LOCALES].map(escapeCSV).join(",");
  const rows = [header];

  for (const key of sortedKeys) {
    const row = [key];
    for (const locale of LOCALES) {
      row.push(translations[locale][key] || "");
    }
    rows.push(row.map(escapeCSV).join(","));
  }

  // Write CSV file
  fs.writeFileSync(OUTPUT_FILE, rows.join("\n"), "utf-8");
  console.log(`\nExported to: ${OUTPUT_FILE}`);
  console.log("\nNext steps:");
  console.log("1. Open Google Sheets and create a new spreadsheet");
  console.log("2. File > Import > Upload translations-export.csv");
  console.log("3. Rename the sheet to 'translations'");
  console.log("4. Share the spreadsheet with your service account email");
  console.log("5. Add the spreadsheet ID to .env.local as GOOGLE_SPREADSHEET_ID");
}

exportTranslations();

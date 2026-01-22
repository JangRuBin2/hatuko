import { PrismaClient } from "@prisma/client";
import { lessons } from "./data/lessons";
import { vocabulary } from "./data/vocabulary";
import { quizzes } from "./data/quizzes";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data
  console.log("🗑️  Clearing existing data...");
  await prisma.quiz.deleteMany();
  await prisma.vocabulary.deleteMany();
  await prisma.lesson.deleteMany();

  // Seed Lessons
  console.log("📚 Seeding lessons...");
  for (const lesson of lessons) {
    await prisma.lesson.create({
      data: lesson,
    });
  }
  console.log(`✅ Created ${lessons.length} lessons`);

  // Seed Vocabulary
  console.log("📝 Seeding vocabulary...");
  for (const vocab of vocabulary) {
    const { lessonSlug, ...vocabData } = vocab;

    // Find the lesson by slug if provided
    let lessonId: string | undefined;
    if (lessonSlug) {
      const lesson = await prisma.lesson.findUnique({
        where: { slug: lessonSlug },
      });
      if (lesson) {
        lessonId = lesson.id;
      }
    }

    await prisma.vocabulary.create({
      data: {
        ...vocabData,
        lessonId,
      },
    });
  }
  console.log(`✅ Created ${vocabulary.length} vocabulary items`);

  // Seed Quizzes
  console.log("🧩 Seeding quizzes...");
  let quizCount = 0;
  for (const quizData of quizzes) {
    const { lessonSlug, questions } = quizData;

    // Find the lesson
    const lesson = await prisma.lesson.findUnique({
      where: { slug: lessonSlug },
    });

    if (lesson) {
      for (const question of questions) {
        await prisma.quiz.create({
          data: {
            ...question,
            lessonId: lesson.id,
          },
        });
        quizCount++;
      }
    }
  }
  console.log(`✅ Created ${quizCount} quiz questions`);

  console.log("🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

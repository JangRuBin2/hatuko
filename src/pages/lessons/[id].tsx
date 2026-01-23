import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Clock } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext, GetStaticPaths } from "next";
import { getI18nProps, locales } from "@/lib/i18n";

// Mock lesson data
const mockLesson = {
  id: "1",
  title: "Hangul Basics 1: Vowels",
  titleKo: "한글 기초 1: 모음",
  description: "Learn the basic Korean vowels",
  estimatedMinutes: 15,
  content: {
    sections: [
      {
        title: "Introduction to Hangul",
        content:
          "The Korean alphabet, known as Hangul (한글), was created in 1443 by King Sejong the Great. It is considered one of the most scientific writing systems in the world.",
      },
      {
        title: "Basic Vowels",
        content:
          "Korean has 10 basic vowels. Today we will learn the first 6 basic vowels: ㅏ (a), ㅓ (eo), ㅗ (o), ㅜ (u), ㅡ (eu), ㅣ (i).",
      },
    ],
    vocabulary: [
      { word: "ㅏ", reading: "a", meaning: 'Vowel sound "a" as in "father"' },
      { word: "ㅓ", reading: "eo", meaning: 'Vowel sound "eo" as in "sun"' },
      { word: "ㅗ", reading: "o", meaning: 'Vowel sound "o" as in "go"' },
      { word: "ㅜ", reading: "u", meaning: 'Vowel sound "u" as in "moon"' },
      { word: "ㅡ", reading: "eu", meaning: 'Vowel sound "eu" - no English equivalent' },
      { word: "ㅣ", reading: "i", meaning: 'Vowel sound "i" as in "see"' },
    ],
  },
  quiz: [
    {
      id: "q1",
      question: 'Which vowel makes the "a" sound (as in "father")?',
      options: ["ㅏ", "ㅓ", "ㅗ", "ㅜ"],
      answer: "ㅏ",
    },
    {
      id: "q2",
      question: 'Which vowel makes the "u" sound (as in "moon")?',
      options: ["ㅗ", "ㅜ", "ㅡ", "ㅣ"],
      answer: "ㅜ",
    },
    {
      id: "q3",
      question: 'Which vowel makes the "i" sound (as in "see")?',
      options: ["ㅏ", "ㅓ", "ㅡ", "ㅣ"],
      answer: "ㅣ",
    },
  ],
};

export default function LessonDetailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { id } = router.query;
  const t = useTranslations();

  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <Layout>
        <PageLoading />
      </Layout>
    );
  }

  if (!session) {
    return null;
  }

  const totalSections = mockLesson.content.sections.length + 1; // +1 for vocabulary
  const progress = showQuiz
    ? 100
    : ((currentSection + 1) / totalSections) * 100;

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const calculateScore = () => {
    let correct = 0;
    mockLesson.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.answer) {
        correct++;
      }
    });
    return Math.round((correct / mockLesson.quiz.length) * 100);
  };

  const handleComplete = () => {
    // In a real app, this would call the API to save progress
    router.push("/lessons");
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/lessons">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {mockLesson.estimatedMinutes} min
            </div>
          </div>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold">{mockLesson.title}</h1>
          <p className="text-muted-foreground">{mockLesson.titleKo}</p>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Content */}
        {!showQuiz ? (
          <div className="space-y-6">
            {/* Sections */}
            {currentSection < mockLesson.content.sections.length && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {mockLesson.content.sections[currentSection].title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {mockLesson.content.sections[currentSection].content}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Vocabulary Section */}
            {currentSection === mockLesson.content.sections.length && (
              <Card>
                <CardHeader>
                  <CardTitle>Key Vocabulary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {mockLesson.content.vocabulary.map((vocab) => (
                      <Card key={vocab.word} className="p-4">
                        <p className="text-2xl font-bold text-center">
                          {vocab.word}
                        </p>
                        <p className="text-center text-sm text-muted-foreground">
                          {vocab.reading}
                        </p>
                        <p className="text-center text-sm mt-2">{vocab.meaning}</p>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                disabled={currentSection === 0}
              >
                Previous
              </Button>
              <Button
                onClick={() => {
                  if (currentSection < totalSections - 1) {
                    setCurrentSection(currentSection + 1);
                  } else {
                    setShowQuiz(true);
                  }
                }}
              >
                {currentSection < totalSections - 1 ? "Next" : "Start Quiz"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Quiz */}
            <Card>
              <CardHeader>
                <CardTitle>Quiz Time!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {mockLesson.quiz.map((question, index) => (
                  <div key={question.id} className="space-y-3">
                    <p className="font-medium">
                      {index + 1}. {question.question}
                    </p>
                    <RadioGroup
                      value={quizAnswers[question.id]}
                      onValueChange={(value) =>
                        setQuizAnswers({ ...quizAnswers, [question.id]: value })
                      }
                      disabled={quizSubmitted}
                    >
                      {question.options.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                          <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                          <Label
                            htmlFor={`${question.id}-${option}`}
                            className={
                              quizSubmitted
                                ? option === question.answer
                                  ? "text-green-600"
                                  : quizAnswers[question.id] === option
                                  ? "text-red-600"
                                  : ""
                                : ""
                            }
                          >
                            {option}
                            {quizSubmitted && option === question.answer && (
                              <Check className="inline ml-2 h-4 w-4 text-green-600" />
                            )}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}

                {quizSubmitted && (
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <p className="text-lg font-semibold">
                      Your Score: {calculateScore()}%
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {calculateScore() >= 70
                        ? "Great job! You passed this lesson."
                        : "Keep practicing! You can try again."}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => {
                  setShowQuiz(false);
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
              >
                Back to Lesson
              </Button>
              {!quizSubmitted ? (
                <Button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length < mockLesson.quiz.length}
                >
                  Submit Quiz
                </Button>
              ) : (
                <Button onClick={handleComplete}>Complete Lesson</Button>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  // Generate paths for all lesson IDs and locales
  const lessonIds = ["1", "2", "3", "4", "5", "6"];
  const paths = locales.flatMap((locale) =>
    lessonIds.map((id) => ({
      params: { id },
      locale,
    }))
  );

  return {
    paths,
    fallback: "blocking",
  };
};

export async function getStaticProps(context: GetStaticPropsContext) {
  return {
    props: {
      ...(await getI18nProps(context)),
    },
  };
}

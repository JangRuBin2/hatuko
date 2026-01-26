import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, X, Clock } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import TTSButton from "@/components/common/TTSButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext, GetStaticPaths } from "next";
import { getI18nProps, locales } from "@/lib/i18n";
import { useLesson, completeLesson } from "@/hooks/useApi";
import { toast } from "sonner";

export default function LessonDetailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { id } = router.query;
  const t = useTranslations();

  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Use API hook for lesson data
  const { lesson, isLoading } = useLesson(id as string | undefined);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading" || isLoading) {
    return (
      <Layout>
        <PageLoading />
      </Layout>
    );
  }

  if (!session || !lesson) {
    return null;
  }

  // Parse lesson content
  const content = lesson.content as {
    sections?: { title: string; content: string }[];
  } | null;
  const sections = content?.sections ?? [];
  const vocabulary = lesson.vocabularies ?? [];
  const quizzes = lesson.quizzes ?? [];

  const totalSections = sections.length + (vocabulary.length > 0 ? 1 : 0);
  const progress = showQuiz
    ? 100
    : ((currentSection + 1) / Math.max(totalSections, 1)) * 100;

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const calculateScore = () => {
    let correct = 0;
    quizzes.forEach((q) => {
      const userAnswer = quizAnswers[q.id] ?? "";
      const correctAnswer = q.answer ?? "";
      // Case-insensitive comparison for FILL_BLANK, exact match for others
      const isCorrect = q.questionType === "FILL_BLANK"
        ? userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase().trim()
        : userAnswer === correctAnswer;
      if (isCorrect) {
        correct++;
      }
    });
    return quizzes.length > 0 ? Math.round((correct / quizzes.length) * 100) : 0;
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    try {
      const score = calculateScore();
      await completeLesson(lesson.id, score);
      toast.success(t("lessons.detail.completed"));
      router.push("/lessons");
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/lessons">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("common.back")}
            </Link>
          </Button>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {lesson.estimatedMinutes} min
            </div>
          </div>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-muted-foreground">{lesson.titleKo}</p>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{t("common.progress")}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Content */}
        {!showQuiz ? (
          <div className="space-y-6">
            {/* Sections */}
            {currentSection < sections.length && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    {sections[currentSection].title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {sections[currentSection].content}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Vocabulary Section */}
            {vocabulary.length > 0 && currentSection === sections.length && (
              <Card>
                <CardHeader>
                  <CardTitle>{t("lessons.detail.keyVocabulary")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {vocabulary.map((vocab) => (
                      <Card key={vocab.id} className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <p className="text-2xl font-bold">{vocab.word}</p>
                          <TTSButton text={vocab.word} />
                        </div>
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
                {t("common.previous")}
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
                {currentSection < totalSections - 1 ? t("common.next") : t("lessons.detail.startQuiz")}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Quiz */}
            <Card>
              <CardHeader>
                <CardTitle>{t("lessons.detail.quizTime")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {quizzes.map((question, index) => {
                  const userAnswer = quizAnswers[question.id] ?? "";
                  const isCorrect = userAnswer.toLowerCase() === question.answer?.toLowerCase();

                  // Render based on question type
                  if (question.questionType === "FILL_BLANK") {
                    return (
                      <div key={question.id} className="space-y-3">
                        <p className="font-medium">
                          {index + 1}. {question.question}
                        </p>
                        <div className="flex items-center gap-2">
                          <Input
                            value={userAnswer}
                            onChange={(e) =>
                              setQuizAnswers((prev) => ({ ...prev, [question.id]: e.target.value }))
                            }
                            disabled={quizSubmitted}
                            placeholder={t("lessons.quiz.typeAnswer")}
                            className={
                              quizSubmitted
                                ? isCorrect
                                  ? "border-green-500 bg-green-50"
                                  : "border-red-500 bg-red-50"
                                : ""
                            }
                          />
                          {quizSubmitted && (
                            isCorrect
                              ? <Check className="h-5 w-5 text-green-600" />
                              : <X className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        {quizSubmitted && !isCorrect && (
                          <p className="text-sm text-green-600">
                            {t("lessons.quiz.correctAnswer")}: {question.answer}
                          </p>
                        )}
                      </div>
                    );
                  }

                  // For TRUE_FALSE and MULTIPLE_CHOICE questions
                  const options =
                    question.questionType === "TRUE_FALSE"
                      ? ["true", "false"]
                      : (question.options ?? []);

                  return (
                    <div key={question.id} className="space-y-3">
                      <p className="font-medium">
                        {index + 1}. {question.question}
                      </p>
                      <RadioGroup
                        value={userAnswer}
                        onValueChange={(value) =>
                          setQuizAnswers((prev) => ({ ...prev, [question.id]: value }))
                        }
                        disabled={quizSubmitted}
                      >
                        {options.map((option) => (
                          <div key={option} className="flex items-center space-x-2">
                            <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                            <Label
                              htmlFor={`${question.id}-${option}`}
                              className={
                                quizSubmitted
                                  ? option === question.answer
                                    ? "text-green-600"
                                    : userAnswer === option
                                    ? "text-red-600"
                                    : ""
                                  : ""
                              }
                            >
                              {question.questionType === "TRUE_FALSE"
                                ? option === "true" ? "True" : "False"
                                : option}
                              {quizSubmitted && option === question.answer && (
                                <Check className="inline ml-2 h-4 w-4 text-green-600" />
                              )}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  );
                })}

                {quizSubmitted && (
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <p className="text-lg font-semibold">
                      {t("lessons.detail.yourScore", { score: calculateScore() })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {calculateScore() >= 70
                        ? t("lessons.detail.passed")
                        : t("lessons.detail.keepPracticing")}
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
                {t("lessons.detail.backToLesson")}
              </Button>
              {!quizSubmitted ? (
                <Button
                  onClick={handleQuizSubmit}
                  disabled={
                    quizzes.some((q) => {
                      const answer = quizAnswers[q.id];
                      return !answer || (typeof answer === "string" && answer.trim() === "");
                    })
                  }
                >
                  {t("lessons.detail.submitQuiz")}
                </Button>
              ) : (
                <Button onClick={handleComplete} disabled={isSubmitting}>
                  {t("lessons.detail.completeLesson")}
                </Button>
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

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Frown, Meh, Smile, ThumbsUp } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import FlashCard from "@/components/flashcard/FlashCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext, GetStaticPaths } from "next";
import { getI18nProps, locales } from "@/lib/i18n";
import { useStudySession, submitStudyResult } from "@/hooks/useApi";
import { toast } from "sonner";

type Rating = "AGAIN" | "HARD" | "GOOD" | "EASY";

interface StudyResult {
  cardId: string;
  rating: Rating;
}

export default function FlashcardStudyPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { deckId } = router.query;
  const t = useTranslations();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [results, setResults] = useState<StudyResult[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [startTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Use API hook for study session
  const { session: studySession, isLoading } = useStudySession(deckId as string | undefined);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  if (status === "loading" || isLoading) {
    return (
      <Layout>
        <PageLoading />
      </Layout>
    );
  }

  if (!session) {
    return null;
  }

  const cards = studySession?.cards ?? [];
  const currentCard = cards[currentIndex];
  const progress = cards.length > 0 ? ((currentIndex + 1) / cards.length) * 100 : 0;

  const handleRate = (rating: Rating) => {
    if (!currentCard) return;

    const result: StudyResult = {
      cardId: currentCard.id,
      rating,
    };
    setResults([...results, result]);

    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setIsComplete(true);
      // Submit results to API
      handleSubmitResults([...results, result]);
    }
  };

  const handleSubmitResults = async (finalResults: StudyResult[]) => {
    if (!deckId) return;

    setIsSubmitting(true);
    try {
      await submitStudyResult(deckId as string, finalResults);
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const correctCount = results.filter(
    (r) => r.rating === "GOOD" || r.rating === "EASY"
  ).length;

  // Handle empty cards
  if (cards.length === 0) {
    return (
      <Layout>
        <div className="max-w-md mx-auto space-y-6 py-8 text-center">
          <p className="text-muted-foreground">{t("flashcards.empty.noCardsToStudy")}</p>
          <Button asChild>
            <Link href="/flashcards">{t("flashcards.result.backToDecks")}</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  if (isComplete) {
    const accuracy = cards.length > 0 ? Math.round((correctCount / cards.length) * 100) : 0;
    const toReview = results.filter(
      (r) => r.rating === "AGAIN" || r.rating === "HARD"
    ).length;

    return (
      <Layout>
        <div className="max-w-md mx-auto space-y-6 py-8">
          <Card>
            <CardHeader className="text-center">
              <div className="text-4xl mb-4">
                {accuracy >= 80 ? "🎉" : accuracy >= 50 ? "👍" : "💪"}
              </div>
              <CardTitle className="text-2xl">
                {accuracy >= 80
                  ? t("flashcards.result.greatJob")
                  : accuracy >= 50
                  ? t("flashcards.result.goodProgress")
                  : t("flashcards.result.keepPracticing")}
              </CardTitle>
              <CardDescription>{t("flashcards.result.title")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{cards.length}</p>
                  <p className="text-sm text-muted-foreground">{t("flashcards.result.cardsStudied")}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{correctCount}</p>
                  <p className="text-sm text-muted-foreground">{t("flashcards.result.correct")}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-500">{toReview}</p>
                  <p className="text-sm text-muted-foreground">{t("flashcards.result.toReview")}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{t("flashcards.result.timeSpent", { time: "" })}</span>
                  <span>{formatTime(elapsedTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>{t("flashcards.result.accuracy", { percent: "" })}</span>
                  <span>{accuracy}%</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="/flashcards">{t("flashcards.result.backToDecks")}</Link>
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    setCurrentIndex(0);
                    setResults([]);
                    setIsComplete(false);
                    setIsFlipped(false);
                  }}
                >
                  {t("flashcards.result.studyAgain")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/flashcards">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("flashcards.study.exit")}
            </Link>
          </Button>
          <span className="text-sm text-muted-foreground">
            {t("flashcards.study.cardProgress", { current: currentIndex + 1, total: cards.length })}
          </span>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {formatTime(elapsedTime)}
          </div>
        </div>

        {/* Progress Bar */}
        <Progress value={progress} className="h-2" />

        {/* Flashcard */}
        {currentCard && (
          <div className="py-8">
            <FlashCard
              front={currentCard.front}
              back={currentCard.back}
              hint={currentCard.hint ?? undefined}
              onFlip={setIsFlipped}
            />
          </div>
        )}

        {/* Rating Buttons */}
        {isFlipped && (
          <div className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              {t("flashcards.study.rating.title")}
            </p>
            <div className="grid grid-cols-4 gap-2">
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("AGAIN")}
              >
                <Frown className="h-5 w-5 text-red-500 mb-1" />
                <span className="text-xs">{t("flashcards.study.rating.again")}</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("HARD")}
              >
                <Meh className="h-5 w-5 text-orange-500 mb-1" />
                <span className="text-xs">{t("flashcards.study.rating.hard")}</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("GOOD")}
              >
                <Smile className="h-5 w-5 text-green-500 mb-1" />
                <span className="text-xs">{t("flashcards.study.rating.good")}</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("EASY")}
              >
                <ThumbsUp className="h-5 w-5 text-blue-500 mb-1" />
                <span className="text-xs">{t("flashcards.study.rating.easy")}</span>
              </Button>
            </div>
          </div>
        )}

        {!isFlipped && (
          <p className="text-center text-sm text-muted-foreground">
            {t("flashcards.study.tapToFlip")}
          </p>
        )}
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  // Generate paths for all deck IDs and locales
  const deckIds = ["1", "2", "3"];
  const paths = locales.flatMap((locale) =>
    deckIds.map((deckId) => ({
      params: { deckId },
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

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

// Mock cards data
const mockCards = [
  { id: "1", front: "안녕하세요", back: "Hello (formal)", hint: "annyeonghaseyo" },
  { id: "2", front: "감사합니다", back: "Thank you (formal)", hint: "gamsahamnida" },
  { id: "3", front: "네", back: "Yes", hint: "ne" },
  { id: "4", front: "아니요", back: "No", hint: "aniyo" },
  { id: "5", front: "잘 지내세요?", back: "How are you?", hint: "jal jinaeseyo?" },
];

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

  const currentCard = mockCards[currentIndex];
  const progress = ((currentIndex + 1) / mockCards.length) * 100;

  const handleRate = (rating: Rating) => {
    const result: StudyResult = {
      cardId: currentCard.id,
      rating,
    };
    setResults([...results, result]);

    if (currentIndex < mockCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setIsComplete(true);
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

  if (isComplete) {
    const accuracy = Math.round((correctCount / mockCards.length) * 100);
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
                {accuracy >= 80 ? "Great Job!" : accuracy >= 50 ? "Good Progress!" : "Keep Practicing!"}
              </CardTitle>
              <CardDescription>You completed this study session!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{mockCards.length}</p>
                  <p className="text-sm text-muted-foreground">Cards</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{correctCount}</p>
                  <p className="text-sm text-muted-foreground">Correct</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-500">{toReview}</p>
                  <p className="text-sm text-muted-foreground">To Review</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Time spent</span>
                  <span>{formatTime(elapsedTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Accuracy</span>
                  <span>{accuracy}%</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="/flashcards">Back to Decks</Link>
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
                  Study Again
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
              Exit
            </Link>
          </Button>
          <span className="text-sm text-muted-foreground">
            Card {currentIndex + 1} of {mockCards.length}
          </span>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {formatTime(elapsedTime)}
          </div>
        </div>

        {/* Progress Bar */}
        <Progress value={progress} className="h-2" />

        {/* Flashcard */}
        <div className="py-8">
          <FlashCard
            front={currentCard.front}
            back={currentCard.back}
            hint={currentCard.hint}
            onFlip={setIsFlipped}
          />
        </div>

        {/* Rating Buttons */}
        {isFlipped && (
          <div className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              How well did you know this?
            </p>
            <div className="grid grid-cols-4 gap-2">
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("AGAIN")}
              >
                <Frown className="h-5 w-5 text-red-500 mb-1" />
                <span className="text-xs">Again</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("HARD")}
              >
                <Meh className="h-5 w-5 text-orange-500 mb-1" />
                <span className="text-xs">Hard</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("GOOD")}
              >
                <Smile className="h-5 w-5 text-green-500 mb-1" />
                <span className="text-xs">Good</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col h-auto py-3"
                onClick={() => handleRate("EASY")}
              >
                <ThumbsUp className="h-5 w-5 text-blue-500 mb-1" />
                <span className="text-xs">Easy</span>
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

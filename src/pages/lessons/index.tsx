import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Lock, Circle, Play } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";

// Mock lessons data
const mockLessons = [
  {
    id: "1",
    title: "Hangul Basics 1: Vowels",
    titleKo: "한글 기초 1: 모음",
    description: "Learn the basic Korean vowels",
    level: "BEGINNER",
    category: "HANGUL",
    estimatedMinutes: 15,
    status: "COMPLETED",
  },
  {
    id: "2",
    title: "Hangul Basics 2: Consonants",
    titleKo: "한글 기초 2: 자음",
    description: "Learn the Korean consonants",
    level: "BEGINNER",
    category: "HANGUL",
    estimatedMinutes: 20,
    status: "IN_PROGRESS",
  },
  {
    id: "3",
    title: "Basic Greetings",
    titleKo: "기본 인사",
    description: "Essential greetings for daily life",
    level: "BEGINNER",
    category: "CONVERSATION",
    estimatedMinutes: 15,
    status: "NOT_STARTED",
  },
  {
    id: "4",
    title: "Numbers 1-10",
    titleKo: "숫자 1-10",
    description: "Learn Korean numbers from 1 to 10",
    level: "BEGINNER",
    category: "VOCABULARY",
    estimatedMinutes: 20,
    status: "NOT_STARTED",
  },
  {
    id: "5",
    title: "Basic Sentence Structure",
    titleKo: "기본 문장 구조",
    description: "Understanding Korean sentence order",
    level: "ELEMENTARY",
    category: "GRAMMAR",
    estimatedMinutes: 25,
    status: "LOCKED",
  },
  {
    id: "6",
    title: "Particles: 은/는 and 이/가",
    titleKo: "조사: 은/는 과 이/가",
    description: "Subject and topic markers",
    level: "ELEMENTARY",
    category: "GRAMMAR",
    estimatedMinutes: 30,
    status: "LOCKED",
  },
];

const levelLabels = {
  BEGINNER: "Beginner",
  ELEMENTARY: "Elementary",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
};

const categoryLabels = {
  HANGUL: "Hangul",
  GRAMMAR: "Grammar",
  VOCABULARY: "Vocabulary",
  CONVERSATION: "Conversation",
  CULTURE: "Culture",
  TOPIK: "TOPIK",
};

const statusIcons = {
  COMPLETED: Check,
  IN_PROGRESS: Play,
  NOT_STARTED: Circle,
  LOCKED: Lock,
};

const statusColors = {
  COMPLETED: "text-green-600 bg-green-100",
  IN_PROGRESS: "text-blue-600 bg-blue-100",
  NOT_STARTED: "text-gray-400",
  LOCKED: "text-gray-300",
};

export default function LessonsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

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

  const filteredLessons = mockLessons.filter((lesson) => {
    const matchesLevel = levelFilter === "all" || lesson.level === levelFilter;
    const matchesCategory = categoryFilter === "all" || lesson.category === categoryFilter;
    return matchesLevel && matchesCategory;
  });

  // Group lessons by level
  const groupedLessons = filteredLessons.reduce((acc, lesson) => {
    const level = lesson.level;
    if (!acc[level]) {
      acc[level] = [];
    }
    acc[level].push(lesson);
    return acc;
  }, {} as Record<string, typeof mockLessons>);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("lessons.title")}</h1>
          <p className="text-muted-foreground">
            {t("lessons.subtitle")}
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-4">
          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t("common.all")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("common.all")}</SelectItem>
              <SelectItem value="BEGINNER">{t("lessons.levels.BEGINNER")}</SelectItem>
              <SelectItem value="ELEMENTARY">{t("lessons.levels.ELEMENTARY")}</SelectItem>
              <SelectItem value="INTERMEDIATE">{t("lessons.levels.INTERMEDIATE")}</SelectItem>
              <SelectItem value="ADVANCED">{t("lessons.levels.ADVANCED")}</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t("common.all")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("common.all")}</SelectItem>
              <SelectItem value="HANGUL">{t("lessons.categories.HANGUL")}</SelectItem>
              <SelectItem value="GRAMMAR">{t("lessons.categories.GRAMMAR")}</SelectItem>
              <SelectItem value="VOCABULARY">{t("lessons.categories.VOCABULARY")}</SelectItem>
              <SelectItem value="CONVERSATION">{t("lessons.categories.CONVERSATION")}</SelectItem>
              <SelectItem value="CULTURE">{t("lessons.categories.CULTURE")}</SelectItem>
              <SelectItem value="TOPIK">{t("lessons.categories.TOPIK")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Lessons by Level */}
        <div className="space-y-8">
          {Object.entries(groupedLessons).map(([level, lessons]) => (
            <div key={level}>
              <h2 className="text-xl font-semibold mb-4">
                {t(`lessons.levels.${level}` as any)}
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {lessons.map((lesson) => {
                  const StatusIcon = statusIcons[lesson.status as keyof typeof statusIcons];
                  const isLocked = lesson.status === "LOCKED";

                  return (
                    <Link
                      key={lesson.id}
                      href={isLocked ? "#" : `/lessons/${lesson.id}`}
                      className={cn(isLocked && "cursor-not-allowed")}
                    >
                      <Card
                        className={cn(
                          "h-full transition-colors",
                          !isLocked && "hover:bg-accent",
                          isLocked && "opacity-60"
                        )}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between">
                            <div
                              className={cn(
                                "flex h-8 w-8 items-center justify-center rounded-full",
                                statusColors[lesson.status as keyof typeof statusColors]
                              )}
                            >
                              <StatusIcon className="h-4 w-4" />
                            </div>
                            <Badge variant="secondary">
                              {t(`lessons.categories.${lesson.category}` as any)}
                            </Badge>
                          </div>
                          <CardTitle className="text-base mt-2">{lesson.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{lesson.titleKo}</p>
                        </CardHeader>
                        <CardContent>
                          <CardDescription>{lesson.description}</CardDescription>
                          <p className="mt-2 text-xs text-muted-foreground">
                            {t("lessons.lessonCard.minutes", { minutes: lesson.estimatedMinutes })}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export async function getStaticProps(context: GetStaticPropsContext) {
  return {
    props: {
      ...(await getI18nProps(context)),
    },
  };
}

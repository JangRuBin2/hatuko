import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Link from "next/link";
import { BookOpen, Clock, Flame, GraduationCap, Languages, MessageCircle } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import StatsCard from "@/components/dashboard/StatsCard";
import DailyGoal from "@/components/dashboard/DailyGoal";
import RecentActivity from "@/components/dashboard/RecentActivity";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Activity } from "@/types";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";

// Mock data - will be replaced with API calls
const mockStats = {
  currentStreak: 7,
  totalWordsLearned: 234,
  totalStudyMinutes: 750,
  todayWordsLearned: 8,
  dailyGoal: 10,
};

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "lesson_completed",
    description: "Completed Lesson 2: Hangul Basics",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: "2",
    type: "words_learned",
    description: "Learned 15 new words",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // yesterday
  },
  {
    id: "3",
    type: "streak_achieved",
    description: "5-day streak achieved!",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  },
];

const quickActionConfigs = [
  {
    key: "practiceFlashcards",
    href: "/flashcards",
    icon: GraduationCap,
  },
  {
    key: "reviewWords",
    href: "/vocabulary",
    icon: Languages,
  },
  {
    key: "newLesson",
    href: "/lessons",
    icon: BookOpen,
  },
  {
    key: "aiChat",
    href: "/tutor",
    icon: MessageCircle,
  },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();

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

  const userName = session.user?.name?.split(" ")[0] || "there";
  const greeting = getGreeting(t);

  const quickActions = quickActionConfigs.map((action) => ({
    ...action,
    title: t(`dashboard.quickActions.${action.key}`),
    description: t(`dashboard.quickActions.${action.key}Description` as any) || "",
  }));

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {greeting}, {userName}!
          </h1>
          <p className="text-muted-foreground">
            {t("dashboard.subtitle")}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <StatsCard
            title={t("dashboard.stats.streak")}
            value={t("profile.statistics.days", { days: mockStats.currentStreak })}
            icon={Flame}
            iconColor="text-orange-500"
          />
          <StatsCard
            title={t("dashboard.stats.wordsLearned")}
            value={mockStats.totalWordsLearned}
            icon={Languages}
            iconColor="text-blue-500"
          />
          <StatsCard
            title={t("dashboard.stats.studyTime")}
            value={formatStudyTime(mockStats.totalStudyMinutes)}
            icon={Clock}
            iconColor="text-green-500"
          />
        </div>

        {/* Daily Goal */}
        <DailyGoal current={mockStats.todayWordsLearned} goal={mockStats.dailyGoal} />

        {/* Continue Learning */}
        <Card>
          <CardHeader>
            <CardTitle>{t("dashboard.continueStudying")}</CardTitle>
            <CardDescription>{t("lessons.detail.continueLesson")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Lesson 3: Basic Grammar</p>
                  <p className="text-sm text-muted-foreground">Progress: 60%</p>
                </div>
              </div>
              <Button asChild>
                <Link href="/lessons/3">{t("lessons.detail.continueLesson")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div>
          <h2 className="mb-4 text-lg font-semibold">{t("dashboard.quickActions.title")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Link key={action.title} href={action.href}>
                <Card className="h-full transition-colors hover:bg-accent">
                  <CardHeader className="pb-2">
                    <action.icon className="h-6 w-6 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-base">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity activities={mockActivities} />
      </div>
    </Layout>
  );
}

function getGreeting(t: ReturnType<typeof useTranslations>): string {
  const hour = new Date().getHours();
  if (hour < 12) return t("dashboard.greeting.morning");
  if (hour < 18) return t("dashboard.greeting.afternoon");
  return t("dashboard.greeting.evening");
}

function formatStudyTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export async function getStaticProps(context: GetStaticPropsContext) {
  return {
    props: {
      ...(await getI18nProps(context)),
    },
  };
}

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BookOpen, Clock, Flame, Languages, Trophy, LogOut, Pencil } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";
import { useUserProfile, updateUserProfile } from "@/hooks/useApi";
import CustomAvatar from "@/components/avatar/CustomAvatar";
import AvatarEditor from "@/components/avatar/AvatarEditor";
import { AvatarConfig } from "@/components/avatar/AvatarConfig";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { logout } = useAuth();
  const t = useTranslations();
  const { profile, isLoading, mutate } = useUserProfile();
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);
  const [settings, setSettings] = useState({
    level: "BEGINNER",
    dailyGoal: "10",
    timezone: "Asia/Seoul",
  });

  // Sync settings with profile data
  useEffect(() => {
    if (profile) {
      setSettings({
        level: profile.level || "BEGINNER",
        dailyGoal: profile.dailyGoal?.toString() || "10",
        timezone: profile.timezone || "Asia/Seoul",
      });
    }
  }, [profile]);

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

  if (!session) {
    return null;
  }

  const handleSaveSettings = async () => {
    try {
      await updateUserProfile({
        level: settings.level,
        dailyGoal: parseInt(settings.dailyGoal),
        timezone: settings.timezone,
      });
      mutate();
      toast.success(t("profile.settingsSaved"));
    } catch (error) {
      toast.error(t("common.error"));
    }
  };

  const handleSaveAvatar = async (config: AvatarConfig) => {
    setIsSavingAvatar(true);
    try {
      await updateUserProfile({ avatarConfig: config });
      mutate();
      setIsAvatarDialogOpen(false);
      toast.success(t("profile.avatarSaved"));
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSavingAvatar(false);
    }
  };

  const formatStudyTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    return `${hours}h ${mins}m`;
  };

  const memberSince = session.user?.id
    ? new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    : new Date();

  const avatarConfig = profile?.avatarConfig as AvatarConfig | null;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Profile Header with Avatar */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                <DialogTrigger asChild>
                  <button className="relative group">
                    <CustomAvatar config={avatarConfig} size={80} className="ring-2 ring-background" />
                    <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Pencil className="w-6 h-6 text-white" />
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{t("profile.editAvatar")}</DialogTitle>
                  </DialogHeader>
                  <AvatarEditor
                    initialConfig={avatarConfig}
                    onSave={handleSaveAvatar}
                    onCancel={() => setIsAvatarDialogOpen(false)}
                    isSaving={isSavingAvatar}
                  />
                </DialogContent>
              </Dialog>
              <div>
                <h1 className="text-2xl font-bold">{session.user?.name}</h1>
                <p className="text-muted-foreground">{session.user?.email}</p>
                <p className="text-sm text-muted-foreground">
                  {t("profile.memberSince", {
                    date: memberSince.toLocaleDateString(router.locale || "en-US", {
                      month: "long",
                      year: "numeric",
                    }),
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Learning Settings */}
        <Card>
          <CardHeader>
            <CardTitle>{t("profile.learningSettings.title")}</CardTitle>
            <CardDescription>{t("profile.settings")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="level">{t("profile.learningSettings.level")}</Label>
                <Select
                  value={settings.level}
                  onValueChange={(value) => setSettings({ ...settings, level: value })}
                >
                  <SelectTrigger id="level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BEGINNER">{t("lessons.levels.BEGINNER")}</SelectItem>
                    <SelectItem value="ELEMENTARY">{t("lessons.levels.ELEMENTARY")}</SelectItem>
                    <SelectItem value="INTERMEDIATE">{t("lessons.levels.INTERMEDIATE")}</SelectItem>
                    <SelectItem value="ADVANCED">{t("lessons.levels.ADVANCED")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="dailyGoal">{t("profile.learningSettings.dailyGoal")}</Label>
                <Select
                  value={settings.dailyGoal}
                  onValueChange={(value) => setSettings({ ...settings, dailyGoal: value })}
                >
                  <SelectTrigger id="dailyGoal">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">{t("profile.learningSettings.dailyGoalWords", { count: 5 })}</SelectItem>
                    <SelectItem value="10">{t("profile.learningSettings.dailyGoalWords", { count: 10 })}</SelectItem>
                    <SelectItem value="15">{t("profile.learningSettings.dailyGoalWords", { count: 15 })}</SelectItem>
                    <SelectItem value="20">{t("profile.learningSettings.dailyGoalWords", { count: 20 })}</SelectItem>
                    <SelectItem value="30">{t("profile.learningSettings.dailyGoalWords", { count: 30 })}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="timezone">{t("profile.learningSettings.timezone")}</Label>
                <Select
                  value={settings.timezone}
                  onValueChange={(value) => setSettings({ ...settings, timezone: value })}
                >
                  <SelectTrigger id="timezone">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Seoul">Asia/Seoul (KST)</SelectItem>
                    <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                    <SelectItem value="America/Los_Angeles">America/Los_Angeles (PST)</SelectItem>
                    <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                    <SelectItem value="Europe/Paris">Europe/Paris (CET)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={handleSaveSettings}>{t("profile.actions.saveSettings")}</Button>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>{t("profile.statistics.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Languages className="h-5 w-5 text-blue-500" />
                  <span>{t("profile.statistics.totalWords")}</span>
                </div>
                <span className="font-semibold">{profile?.totalWordsLearned || 0}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-green-500" />
                  <span>{t("profile.statistics.studyTime")}</span>
                </div>
                <span className="font-semibold">
                  {formatStudyTime(profile?.totalStudyMinutes || 0)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span>{t("profile.statistics.currentStreak")}</span>
                </div>
                <span className="font-semibold">
                  {t("profile.statistics.days", { days: profile?.currentStreak || 0 })}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <span>{t("profile.statistics.longestStreak")}</span>
                </div>
                <span className="font-semibold">
                  {t("profile.statistics.days", { days: profile?.longestStreak || 0 })}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sign Out */}
        <Card>
          <CardContent className="pt-6">
            <Button variant="destructive" onClick={logout} className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              {t("profile.actions.signOut")}
            </Button>
          </CardContent>
        </Card>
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

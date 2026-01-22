import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BookOpen, Clock, Flame, Languages, Trophy, LogOut } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

// Mock user data
const mockProfile = {
  level: "BEGINNER",
  dailyGoal: 10,
  timezone: "Asia/Seoul",
  totalWordsLearned: 234,
  totalStudyMinutes: 750,
  currentStreak: 7,
  longestStreak: 14,
  lessonsCompleted: 8,
  totalLessons: 24,
};

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { logout } = useAuth();
  const [settings, setSettings] = useState({
    level: mockProfile.level,
    dailyGoal: mockProfile.dailyGoal.toString(),
    timezone: mockProfile.timezone,
  });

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

  const handleSaveSettings = () => {
    // In a real app, this would call the API
    toast.success("Settings saved successfully!");
  };

  const formatStudyTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    return `${hours}h ${mins}m`;
  };

  const memberSince = new Date(session.user?.id ? Date.now() - 30 * 24 * 60 * 60 * 1000 : Date.now());

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                <AvatarFallback className="text-2xl">
                  {session.user?.name?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">{session.user?.name}</h1>
                <p className="text-muted-foreground">{session.user?.email}</p>
                <p className="text-sm text-muted-foreground">
                  Member since {memberSince.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Learning Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Learning Settings</CardTitle>
            <CardDescription>Customize your learning experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="level">Current Level</Label>
                <Select
                  value={settings.level}
                  onValueChange={(value) => setSettings({ ...settings, level: value })}
                >
                  <SelectTrigger id="level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BEGINNER">Beginner</SelectItem>
                    <SelectItem value="ELEMENTARY">Elementary</SelectItem>
                    <SelectItem value="INTERMEDIATE">Intermediate</SelectItem>
                    <SelectItem value="ADVANCED">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="dailyGoal">Daily Goal (words)</Label>
                <Select
                  value={settings.dailyGoal}
                  onValueChange={(value) => setSettings({ ...settings, dailyGoal: value })}
                >
                  <SelectTrigger id="dailyGoal">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 words</SelectItem>
                    <SelectItem value="10">10 words</SelectItem>
                    <SelectItem value="15">15 words</SelectItem>
                    <SelectItem value="20">20 words</SelectItem>
                    <SelectItem value="30">30 words</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="timezone">Timezone</Label>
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

            <Button onClick={handleSaveSettings}>Save Settings</Button>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
            <CardDescription>Your learning progress at a glance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Languages className="h-5 w-5 text-blue-500" />
                  <span>Total Words Learned</span>
                </div>
                <span className="font-semibold">{mockProfile.totalWordsLearned}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-green-500" />
                  <span>Total Study Time</span>
                </div>
                <span className="font-semibold">
                  {formatStudyTime(mockProfile.totalStudyMinutes)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span>Current Streak</span>
                </div>
                <span className="font-semibold">{mockProfile.currentStreak} days</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <span>Longest Streak</span>
                </div>
                <span className="font-semibold">{mockProfile.longestStreak} days</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-purple-500" />
                  <span>Lessons Completed</span>
                </div>
                <span className="font-semibold">
                  {mockProfile.lessonsCompleted} / {mockProfile.totalLessons}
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
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

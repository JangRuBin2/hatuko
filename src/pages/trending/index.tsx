import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ExternalLink, Flame, Play, Music, Tv, Newspaper, Sparkles, Utensils, Globe, Medal, Eye, ThumbsUp } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";
import { useTrending, TrendingVideo } from "@/hooks/useApi";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  KPOP: Music,
  DRAMA: Tv,
  VARIETY: Play,
  NEWS: Newspaper,
  MEME: Sparkles,
  SLANG: Sparkles,
  FOOD: Utensils,
  CULTURE: Globe,
  SPORTS: Medal,
  OTHER: Flame,
};

const CATEGORY_COLORS: Record<string, string> = {
  KPOP: "bg-pink-500/10 text-pink-500",
  DRAMA: "bg-purple-500/10 text-purple-500",
  VARIETY: "bg-yellow-500/10 text-yellow-500",
  NEWS: "bg-blue-500/10 text-blue-500",
  MEME: "bg-orange-500/10 text-orange-500",
  SLANG: "bg-green-500/10 text-green-500",
  FOOD: "bg-red-500/10 text-red-500",
  CULTURE: "bg-indigo-500/10 text-indigo-500",
  SPORTS: "bg-emerald-500/10 text-emerald-500",
  OTHER: "bg-gray-500/10 text-gray-500",
};

const DIFFICULTY_COLORS: Record<string, string> = {
  BEGINNER: "bg-green-500/10 text-green-600",
  ELEMENTARY: "bg-blue-500/10 text-blue-600",
  INTERMEDIATE: "bg-yellow-500/10 text-yellow-600",
  ADVANCED: "bg-red-500/10 text-red-600",
};

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function TrendingCard({ video }: { video: TrendingVideo }) {
  const t = useTranslations();
  const CategoryIcon = CATEGORY_ICONS[video.category] || Flame;

  const handleClick = () => {
    window.open(video.videoUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Card
      className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
      onClick={handleClick}
    >
      {video.thumbnailUrl && (
        <div className="relative aspect-video w-full overflow-hidden">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="absolute top-2 left-2 flex gap-2">
            <Badge className={CATEGORY_COLORS[video.category]}>
              <CategoryIcon className="w-3 h-3 mr-1" />
              {t(`trending.categories.${video.category}`)}
            </Badge>
          </div>
          <div className="absolute top-2 right-2">
            <Badge className={DIFFICULTY_COLORS[video.difficulty]}>
              {t(`common.levels.${video.difficulty}`)}
            </Badge>
          </div>
        </div>
      )}
      <CardHeader className="pb-2">
        <CardTitle className="text-base line-clamp-2 group-hover:text-primary transition-colors">
          {video.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{video.channelTitle}</p>
      </CardHeader>
      <CardContent>
        {/* Keywords */}
        {video.keywords && video.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {video.keywords.slice(0, 5).map((keyword, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {formatNumber(video.viewCount)}
          </span>
          {video.likeCount && (
            <span className="flex items-center gap-1">
              <ThumbsUp className="w-3 h-3" />
              {formatNumber(video.likeCount)}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function TrendingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const { videos, total, isLoading } = useTrending({
    category: categoryFilter !== "all" ? categoryFilter : undefined,
  });

  // Temporarily disabled - redirect to dashboard
  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  // Return null while redirecting
  return null;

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

  const categories = [
    "all",
    "KPOP",
    "DRAMA",
    "VARIETY",
    "NEWS",
    "MEME",
    "SLANG",
    "FOOD",
    "CULTURE",
    "SPORTS",
    "OTHER",
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Flame className="h-8 w-8 text-orange-500" />
              {t("trending.title")}
            </h1>
            <p className="text-muted-foreground">
              {t("trending.subtitle")}
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-4">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder={t("trending.filterCategory")} />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => {
                const Icon = cat === "all" ? Flame : CATEGORY_ICONS[cat];
                return (
                  <SelectItem key={cat} value={cat}>
                    <span className="flex items-center gap-2">
                      {Icon && <Icon className="w-4 h-4" />}
                      {cat === "all" ? t("common.all") : t(`trending.categories.${cat}`)}
                    </span>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground self-center">
            {total} {t("trending.videos")}
          </p>
        </div>

        {/* Trending Grid */}
        {videos.length === 0 ? (
          <div className="text-center py-12">
            <Flame className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              {t("trending.empty")}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <TrendingCard key={video.id} video={video} />
            ))}
          </div>
        )}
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

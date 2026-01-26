import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Users } from "lucide-react";
import { useTranslations } from "next-intl";

interface DiscordBannerProps {
  discordUrl?: string;
}

export default function DiscordBanner({
  discordUrl = "https://discord.gg/hatuko",
}: DiscordBannerProps) {
  const t = useTranslations("support");

  return (
    <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-full">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{t("discord.title")}</h3>
              <p className="text-white/80 text-sm">
                {t("discord.description")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 md:ml-auto">
            <div className="flex items-center gap-1 text-white/80 text-sm">
              <Users className="h-4 w-4" />
              <span>{t("discord.members")}</span>
            </div>
            <Button
              asChild
              variant="secondary"
              className="bg-white text-indigo-600 hover:bg-white/90"
            >
              <a href={discordUrl} target="_blank" rel="noopener noreferrer">
                {t("discord.button")}
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

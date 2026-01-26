import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import { Bot, Construction, Send, User } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  translation?: string;
  tip?: string;
}

// Simulated response scripts
const scenarios = {
  FREE_TALK: {
    name: "Free Talk",
    nameKo: "자유 대화",
    greeting: {
      content: "안녕하세요! 저는 AI 한국어 튜터입니다. 무엇이든 물어보세요!",
      translation: "Hello! I'm your AI Korean tutor. Ask me anything!",
    },
  },
  RESTAURANT: {
    name: "Restaurant",
    nameKo: "식당",
    greeting: {
      content: "어서오세요! 몇 분이세요?",
      translation: "Welcome! How many people?",
      tip: '"분" is a counter for people in honorific form.',
    },
    responses: [
      {
        triggers: ["두 명", "2명", "two", "둘"],
        content: "네, 이쪽으로 오세요. 메뉴판 여기 있습니다.",
        translation: "Yes, please come this way. Here's the menu.",
        quickReplies: ["감사합니다", "메뉴 추천해 주세요"],
      },
      {
        triggers: ["혼자", "한 명", "1명", "one"],
        content: "네, 이쪽 자리로 앉으세요. 메뉴판 드릴게요.",
        translation: "Yes, please take this seat. Here's the menu.",
        quickReplies: ["감사합니다", "물 주세요"],
      },
      {
        triggers: ["추천", "뭐가 맛있", "recommend"],
        content: "오늘의 특선은 김치찌개입니다. 아주 맛있어요!",
        translation: "Today's special is Kimchi Jjigae. It's very delicious!",
        tip: '"특선" means special/specialty dish.',
        quickReplies: ["그거 주세요", "다른 거 추천해 주세요"],
      },
    ],
  },
  SHOPPING: {
    name: "Shopping",
    nameKo: "쇼핑",
    greeting: {
      content: "안녕하세요! 무엇을 찾으세요?",
      translation: "Hello! What are you looking for?",
    },
  },
};

type ScenarioKey = keyof typeof scenarios;

const defaultResponse = {
  content: "네, 알겠습니다! 다른 질문이 있으시면 말씀해 주세요.",
  translation: "Yes, I understand! Please let me know if you have any other questions.",
};

export default function TutorPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [scenario, setScenario] = useState<ScenarioKey>("FREE_TALK");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    // Send greeting when scenario changes
    const scenarioData = scenarios[scenario];
    setMessages([
      {
        id: "greeting",
        role: "assistant",
        content: scenarioData.greeting.content,
        translation: scenarioData.greeting.translation,
        tip: "tip" in scenarioData.greeting ? scenarioData.greeting.tip : undefined,
      },
    ]);
  }, [scenario]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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

  const handleSend = async () => {
    if (!input.trim()) return;

    // Temporarily disabled - show coming soon dialog
    setShowComingSoon(true);
    return;
  };

  const handleQuickReply = (text: string) => {
    setInput(text);
  };

  const currentScenario = scenarios[scenario];
  const lastAssistantMessage = [...messages].reverse().find((m) => m.role === "assistant");
  const quickReplies =
    lastAssistantMessage && "responses" in currentScenario
      ? currentScenario.responses.find((r) =>
          r.triggers.some((t) => lastAssistantMessage.content.includes(t))
        )?.quickReplies || []
      : [];

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-8rem)]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <div>
            <h1 className="text-2xl font-bold">{t("tutor.title")}</h1>
            <p className="text-sm text-muted-foreground">
              {t("tutor.subtitle")}
            </p>
          </div>
          <Select value={scenario} onValueChange={(v) => setScenario(v as ScenarioKey)}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(scenarios).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  {value.name} ({value.nameKo})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  message.role === "assistant"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                {message.role === "assistant" ? (
                  <Bot className="h-4 w-4" />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </div>
              <Card
                className={cn(
                  "max-w-[80%]",
                  message.role === "user" && "bg-primary text-primary-foreground"
                )}
              >
                <CardContent className="p-3">
                  <p className="text-lg">{message.content}</p>
                  {message.translation && (
                    <p
                      className={cn(
                        "text-sm mt-1",
                        message.role === "user"
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      )}
                    >
                      {message.translation}
                    </p>
                  )}
                  {message.tip && (
                    <p className="text-sm mt-2 text-blue-600 bg-blue-50 p-2 rounded">
                      💡 {t("tutor.chat.tip")}: {message.tip}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </div>
              <Card>
                <CardContent className="p-3">
                  <div className="flex gap-1">
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce delay-100">.</span>
                    <span className="animate-bounce delay-200">.</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {quickReplies.length > 0 && (
          <div className="flex gap-2 py-2 overflow-x-auto">
            {quickReplies.map((reply) => (
              <Button
                key={reply}
                variant="outline"
                size="sm"
                onClick={() => handleQuickReply(reply)}
              >
                {reply}
              </Button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2 pt-4 border-t">
          <Textarea
            placeholder={t("tutor.chat.placeholder")}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="min-h-[60px] resize-none"
          />
          <Button onClick={handleSend} disabled={!input.trim() || isTyping}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Coming Soon Dialog */}
      <Dialog open={showComingSoon} onOpenChange={setShowComingSoon}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
              <Construction className="h-6 w-6 text-amber-600" />
            </div>
            <DialogTitle className="text-center">{t("tutor.comingSoon.title")}</DialogTitle>
            <DialogDescription className="text-center">
              {t("tutor.comingSoon.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button onClick={() => setShowComingSoon(false)}>
              {t("common.back")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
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

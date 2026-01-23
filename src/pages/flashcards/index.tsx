import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, BookOpen, MoreVertical, Edit, Trash2 } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";

// Mock data - will be replaced with API calls
const mockDecks = [
  {
    id: "1",
    name: "Basic Greetings",
    description: "Essential Korean greetings and phrases",
    cardCount: 25,
    lastStudied: new Date(Date.now() - 2 * 60 * 60 * 1000),
    progress: 65,
  },
  {
    id: "2",
    name: "Food & Restaurant",
    description: "Vocabulary for dining out",
    cardCount: 40,
    lastStudied: null,
    progress: 0,
  },
  {
    id: "3",
    name: "Numbers & Counting",
    description: "Korean number systems",
    cardCount: 30,
    lastStudied: new Date(Date.now() - 24 * 60 * 60 * 1000),
    progress: 30,
  },
];

export default function FlashcardsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [decks, setDecks] = useState(mockDecks);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newDeck, setNewDeck] = useState({ name: "", description: "" });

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

  const handleCreateDeck = () => {
    if (!newDeck.name) return;

    const deck = {
      id: Date.now().toString(),
      name: newDeck.name,
      description: newDeck.description,
      cardCount: 0,
      lastStudied: null,
      progress: 0,
    };

    setDecks([...decks, deck]);
    setNewDeck({ name: "", description: "" });
    setIsCreateDialogOpen(false);
  };

  const handleDeleteDeck = (id: string) => {
    setDecks(decks.filter((d) => d.id !== id));
  };

  const formatLastStudied = (date: Date | null) => {
    if (!date) return t("flashcards.deckCard.neverStudied");
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return t("time.justNow");
    if (hours < 24) return t("time.hoursAgo", { hours });
    const days = Math.floor(hours / 24);
    return t("time.daysAgo", { days });
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{t("flashcards.title")}</h1>
            <p className="text-muted-foreground">{t("flashcards.subtitle")}</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {t("flashcards.createDeck")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("flashcards.createForm.title")}</DialogTitle>
                <DialogDescription>
                  {t("flashcards.subtitle")}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">{t("flashcards.createForm.name")}</Label>
                  <Input
                    id="name"
                    placeholder={t("flashcards.createForm.namePlaceholder")}
                    value={newDeck.name}
                    onChange={(e) => setNewDeck({ ...newDeck, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">{t("flashcards.createForm.description")}</Label>
                  <Input
                    id="description"
                    placeholder={t("flashcards.createForm.descriptionPlaceholder")}
                    value={newDeck.description}
                    onChange={(e) => setNewDeck({ ...newDeck, description: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  {t("common.cancel")}
                </Button>
                <Button onClick={handleCreateDeck}>{t("flashcards.createForm.create")}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Deck Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {decks.map((deck) => (
            <Card key={deck.id}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">{deck.name}</CardTitle>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        {t("common.edit")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDeleteDeck(deck.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {t("common.delete")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription>{deck.description || "No description"}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    <p>{t("flashcards.deckCard.cards", { count: deck.cardCount })} • {formatLastStudied(deck.lastStudied)}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{t("flashcards.deckCard.progress", { percent: deck.progress })}</span>
                      <span>{deck.progress}%</span>
                    </div>
                    <Progress value={deck.progress} className="h-2" />
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`/flashcards/study/${deck.id}`}>{t("flashcards.deckCard.studyNow")}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Create from Vocabulary Card */}
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] text-center p-6">
              <Plus className="h-8 w-8 text-muted-foreground mb-2" />
              <CardTitle className="text-base">{t("flashcards.createDeck")}</CardTitle>
              <CardDescription>
                {t("flashcards.empty.description")}
              </CardDescription>
            </CardContent>
          </Card>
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

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Edit, Trash2, Play, MoreVertical } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import TTSButton from "@/components/common/TTSButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext, GetStaticPaths } from "next";
import { getI18nProps, locales } from "@/lib/i18n";
import {
  useDeckDetail,
  createFlashcard,
  updateFlashcard,
  deleteFlashcard,
  updateFlashcardDeck,
  DeckCard,
} from "@/hooks/useApi";
import { toast } from "sonner";

export default function DeckDetailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { deckId } = router.query;
  const t = useTranslations();

  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const [isEditCardOpen, setIsEditCardOpen] = useState(false);
  const [isEditDeckOpen, setIsEditDeckOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCard, setEditingCard] = useState<DeckCard | null>(null);
  const [newCard, setNewCard] = useState({ front: "", back: "", hint: "" });
  const [editDeck, setEditDeck] = useState({ name: "", description: "" });

  const { deck, isLoading, mutate } = useDeckDetail(deckId as string | undefined);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (deck) {
      setEditDeck({ name: deck.name, description: deck.description || "" });
    }
  }, [deck]);

  if (status === "loading" || isLoading) {
    return (
      <Layout>
        <PageLoading />
      </Layout>
    );
  }

  if (!session || !deck) {
    return null;
  }

  const handleAddCard = async () => {
    if (!newCard.front || !newCard.back) return;

    setIsSubmitting(true);
    try {
      await createFlashcard({
        deckId: deck.id,
        front: newCard.front,
        back: newCard.back,
        hint: newCard.hint || undefined,
      });
      mutate();
      setNewCard({ front: "", back: "", hint: "" });
      setIsAddCardOpen(false);
      toast.success(t("flashcards.deck.cardAdded"));
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditCard = async () => {
    if (!editingCard || !editingCard.front || !editingCard.back) return;

    setIsSubmitting(true);
    try {
      await updateFlashcard(editingCard.id, {
        front: editingCard.front,
        back: editingCard.back,
        hint: editingCard.hint || undefined,
      });
      mutate();
      setEditingCard(null);
      setIsEditCardOpen(false);
      toast.success(t("flashcards.deck.cardUpdated"));
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    try {
      await deleteFlashcard(cardId);
      mutate();
      toast.success(t("flashcards.deck.cardDeleted"));
    } catch (error) {
      toast.error(t("common.error"));
    }
  };

  const handleEditDeck = async () => {
    if (!editDeck.name) return;

    setIsSubmitting(true);
    try {
      await updateFlashcardDeck(deck.id, {
        name: editDeck.name,
        description: editDeck.description || undefined,
      });
      mutate();
      setIsEditDeckOpen(false);
      toast.success(t("flashcards.deck.deckUpdated"));
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditCard = (card: DeckCard) => {
    setEditingCard({ ...card });
    setIsEditCardOpen(true);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/flashcards">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{deck.name}</h1>
              {deck.description && (
                <p className="text-muted-foreground">{deck.description}</p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditDeckOpen(true)}>
              <Edit className="mr-2 h-4 w-4" />
              {t("common.edit")}
            </Button>
            <Button asChild>
              <Link href={`/flashcards/study/${deck.id}`}>
                <Play className="mr-2 h-4 w-4" />
                {t("flashcards.deckCard.studyNow")}
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 text-sm text-muted-foreground">
          <span>{t("flashcards.deckCard.cards", { count: deck.cards.length })}</span>
        </div>

        {/* Add Card Button */}
        <Button onClick={() => setIsAddCardOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          {t("flashcards.addCards.add")}
        </Button>

        {/* Cards Grid */}
        {deck.cards.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">{t("flashcards.empty.noCardsToStudy")}</p>
            <Button className="mt-4" onClick={() => setIsAddCardOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              {t("flashcards.addCards.add")}
            </Button>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {deck.cards.map((card) => (
              <Card key={card.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{card.front}</CardTitle>
                      <TTSButton text={card.front} size="sm" />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEditCard(card)}>
                          <Edit className="mr-2 h-4 w-4" />
                          {t("common.edit")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteCard(card.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t("common.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{card.back}</p>
                  {card.hint && (
                    <p className="text-sm text-muted-foreground mt-2 italic">
                      {t("flashcards.study.hint")}: {card.hint}
                    </p>
                  )}
                  {card.repetitions > 0 && (
                    <p className="text-xs text-muted-foreground mt-2">
                      {t("flashcards.deck.reviews", { count: card.repetitions })}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Add Card Dialog */}
        <Dialog open={isAddCardOpen} onOpenChange={setIsAddCardOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("flashcards.addCards.title")}</DialogTitle>
              <DialogDescription>
                {t("flashcards.deck.addCardDescription")}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="front">{t("flashcards.addCards.front")}</Label>
                <Input
                  id="front"
                  placeholder="e.g., 안녕하세요"
                  value={newCard.front}
                  onChange={(e) => setNewCard({ ...newCard, front: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="back">{t("flashcards.addCards.back")}</Label>
                <Textarea
                  id="back"
                  placeholder="e.g., Hello"
                  value={newCard.back}
                  onChange={(e) => setNewCard({ ...newCard, back: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="hint">{t("flashcards.addCards.hint")}</Label>
                <Input
                  id="hint"
                  placeholder="e.g., Formal greeting"
                  value={newCard.hint}
                  onChange={(e) => setNewCard({ ...newCard, hint: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddCardOpen(false)}>
                {t("common.cancel")}
              </Button>
              <Button onClick={handleAddCard} disabled={isSubmitting || !newCard.front || !newCard.back}>
                {t("flashcards.addCards.add")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Card Dialog */}
        <Dialog open={isEditCardOpen} onOpenChange={setIsEditCardOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("flashcards.deck.editCard")}</DialogTitle>
            </DialogHeader>
            {editingCard && (
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-front">{t("flashcards.addCards.front")}</Label>
                  <Input
                    id="edit-front"
                    value={editingCard.front}
                    onChange={(e) => setEditingCard({ ...editingCard, front: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-back">{t("flashcards.addCards.back")}</Label>
                  <Textarea
                    id="edit-back"
                    value={editingCard.back}
                    onChange={(e) => setEditingCard({ ...editingCard, back: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-hint">{t("flashcards.addCards.hint")}</Label>
                  <Input
                    id="edit-hint"
                    value={editingCard.hint || ""}
                    onChange={(e) => setEditingCard({ ...editingCard, hint: e.target.value })}
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditCardOpen(false)}>
                {t("common.cancel")}
              </Button>
              <Button onClick={handleEditCard} disabled={isSubmitting}>
                {t("common.save")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Deck Dialog */}
        <Dialog open={isEditDeckOpen} onOpenChange={setIsEditDeckOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("flashcards.deck.editDeck")}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="deck-name">{t("flashcards.createForm.name")}</Label>
                <Input
                  id="deck-name"
                  value={editDeck.name}
                  onChange={(e) => setEditDeck({ ...editDeck, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="deck-description">{t("flashcards.createForm.description")}</Label>
                <Textarea
                  id="deck-description"
                  value={editDeck.description}
                  onChange={(e) => setEditDeck({ ...editDeck, description: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDeckOpen(false)}>
                {t("common.cancel")}
              </Button>
              <Button onClick={handleEditDeck} disabled={isSubmitting || !editDeck.name}>
                {t("common.save")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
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

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import Layout from "@/components/common/Layout";
import { PageLoading } from "@/components/common/Loading";
import WordCard from "@/components/vocabulary/WordCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";
import { useVocabulary, createVocabulary, deleteVocabulary, updateVocabulary } from "@/hooks/useApi";
import { toast } from "sonner";

export default function VocabularyPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newWord, setNewWord] = useState({
    word: "",
    reading: "",
    meaning: "",
  });

  // Use API hook for vocabulary data
  const { vocabulary, total, isLoading, mutate } = useVocabulary({
    search: searchQuery || undefined,
    status: statusFilter !== "all" ? statusFilter : undefined,
  });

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

  const handleFavoriteToggle = async (id: string) => {
    const word = vocabulary.find((v) => v.id === id);
    if (!word) return;

    try {
      await updateVocabulary(id, { isFavorite: !word.isFavorite });
      mutate();
    } catch (error) {
      toast.error(t("common.error"));
    }
  };

  const handleAddWord = async () => {
    if (!newWord.word || !newWord.meaning) return;

    setIsSubmitting(true);
    try {
      await createVocabulary({
        word: newWord.word,
        reading: newWord.reading || undefined,
        meaning: newWord.meaning,
      });
      mutate();
      setNewWord({ word: "", reading: "", meaning: "" });
      setIsAddDialogOpen(false);
      toast.success(t("vocabulary.addForm.success"));
    } catch (error) {
      toast.error(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteVocabulary(id);
      mutate();
      toast.success(t("vocabulary.deleteSuccess"));
    } catch (error) {
      toast.error(t("common.error"));
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{t("vocabulary.title")}</h1>
            <p className="text-muted-foreground">
              {total} {t("vocabulary.subtitle")}
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {t("vocabulary.addWord")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("vocabulary.addForm.title")}</DialogTitle>
                <DialogDescription>
                  {t("vocabulary.subtitle")}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="word">{t("vocabulary.addForm.word")}</Label>
                  <Input
                    id="word"
                    placeholder={t("vocabulary.addForm.wordPlaceholder")}
                    value={newWord.word}
                    onChange={(e) => setNewWord({ ...newWord, word: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="reading">{t("vocabulary.addForm.reading")}</Label>
                  <Input
                    id="reading"
                    placeholder={t("vocabulary.addForm.readingPlaceholder")}
                    value={newWord.reading}
                    onChange={(e) => setNewWord({ ...newWord, reading: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="meaning">{t("vocabulary.addForm.meaning")}</Label>
                  <Input
                    id="meaning"
                    placeholder={t("vocabulary.addForm.meaningPlaceholder")}
                    value={newWord.meaning}
                    onChange={(e) => setNewWord({ ...newWord, meaning: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  {t("common.cancel")}
                </Button>
                <Button onClick={handleAddWord}>{t("vocabulary.addForm.add")}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t("vocabulary.searchPlaceholder")}
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t("common.filter")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("vocabulary.filters.all")}</SelectItem>
              <SelectItem value="NEW">{t("vocabulary.status.NEW")}</SelectItem>
              <SelectItem value="LEARNING">{t("vocabulary.status.LEARNING")}</SelectItem>
              <SelectItem value="REVIEWING">{t("vocabulary.status.REVIEWING")}</SelectItem>
              <SelectItem value="MASTERED">{t("vocabulary.status.MASTERED")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Word List */}
        <div className="space-y-4">
          {vocabulary.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery || statusFilter !== "all"
                  ? t("vocabulary.empty.title")
                  : t("vocabulary.empty.description")}
              </p>
            </div>
          ) : (
            vocabulary.map((word) => (
              <WordCard
                key={word.id}
                word={word.word}
                reading={word.reading ?? undefined}
                meaning={word.meaning}
                status={word.status}
                mastery={word.mastery}
                isFavorite={word.isFavorite}
                onFavoriteToggle={() => handleFavoriteToggle(word.id)}
                onDelete={() => handleDelete(word.id)}
              />
            ))
          )}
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

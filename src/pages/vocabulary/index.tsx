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

// Mock data - will be replaced with API calls
const mockVocabulary = [
  {
    id: "1",
    word: "안녕하세요",
    reading: "annyeonghaseyo",
    meaning: "Hello (formal)",
    status: "MASTERED" as const,
    mastery: 100,
    isFavorite: true,
  },
  {
    id: "2",
    word: "감사합니다",
    reading: "gamsahamnida",
    meaning: "Thank you (formal)",
    status: "LEARNING" as const,
    mastery: 60,
    isFavorite: false,
  },
  {
    id: "3",
    word: "사랑",
    reading: "sarang",
    meaning: "Love",
    status: "NEW" as const,
    mastery: 0,
    isFavorite: false,
  },
  {
    id: "4",
    word: "행복",
    reading: "haengbok",
    meaning: "Happiness",
    status: "REVIEWING" as const,
    mastery: 40,
    isFavorite: true,
  },
];

export default function VocabularyPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [vocabulary, setVocabulary] = useState(mockVocabulary);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newWord, setNewWord] = useState({
    word: "",
    reading: "",
    meaning: "",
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

  const filteredVocabulary = vocabulary.filter((word) => {
    const matchesSearch =
      word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (word.reading && word.reading.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === "all" || word.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleFavoriteToggle = (id: string) => {
    setVocabulary(
      vocabulary.map((v) => (v.id === id ? { ...v, isFavorite: !v.isFavorite } : v))
    );
  };

  const handleAddWord = () => {
    if (!newWord.word || !newWord.meaning) return;

    const newVocab = {
      id: Date.now().toString(),
      ...newWord,
      status: "NEW" as const,
      mastery: 0,
      isFavorite: false,
    };

    setVocabulary([newVocab, ...vocabulary]);
    setNewWord({ word: "", reading: "", meaning: "" });
    setIsAddDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setVocabulary(vocabulary.filter((v) => v.id !== id));
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{t("vocabulary.title")}</h1>
            <p className="text-muted-foreground">
              {vocabulary.length} {t("vocabulary.subtitle")}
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
          {filteredVocabulary.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery || statusFilter !== "all"
                  ? t("vocabulary.empty.title")
                  : t("vocabulary.empty.description")}
              </p>
            </div>
          ) : (
            filteredVocabulary.map((word) => (
              <WordCard
                key={word.id}
                word={word.word}
                reading={word.reading}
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

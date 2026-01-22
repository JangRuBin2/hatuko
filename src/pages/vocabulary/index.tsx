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
            <h1 className="text-3xl font-bold tracking-tight">My Vocabulary</h1>
            <p className="text-muted-foreground">
              {vocabulary.length} words in your collection
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Word
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Word</DialogTitle>
                <DialogDescription>
                  Add a new Korean word to your vocabulary collection.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="word">Korean Word</Label>
                  <Input
                    id="word"
                    placeholder="한국어"
                    value={newWord.word}
                    onChange={(e) => setNewWord({ ...newWord, word: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="reading">Reading (Romanization)</Label>
                  <Input
                    id="reading"
                    placeholder="hangugeo"
                    value={newWord.reading}
                    onChange={(e) => setNewWord({ ...newWord, reading: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="meaning">Meaning (English)</Label>
                  <Input
                    id="meaning"
                    placeholder="Korean language"
                    value={newWord.meaning}
                    onChange={(e) => setNewWord({ ...newWord, meaning: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddWord}>Add Word</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search words..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="NEW">New</SelectItem>
              <SelectItem value="LEARNING">Learning</SelectItem>
              <SelectItem value="REVIEWING">Reviewing</SelectItem>
              <SelectItem value="MASTERED">Mastered</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Word List */}
        <div className="space-y-4">
          {filteredVocabulary.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery || statusFilter !== "all"
                  ? "No words found matching your filters."
                  : "No words in your vocabulary yet. Start by adding some!"}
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

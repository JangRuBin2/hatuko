import { Star, Edit, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import TTSButton from "@/components/common/TTSButton";

interface WordCardProps {
  word: string;
  reading?: string;
  meaning: string;
  status: "NEW" | "LEARNING" | "REVIEWING" | "MASTERED";
  mastery: number;
  isFavorite: boolean;
  onFavoriteToggle?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const statusColors = {
  NEW: "bg-gray-100 text-gray-800",
  LEARNING: "bg-blue-100 text-blue-800",
  REVIEWING: "bg-yellow-100 text-yellow-800",
  MASTERED: "bg-green-100 text-green-800",
};

export default function WordCard({
  word,
  reading,
  meaning,
  status,
  mastery,
  isFavorite,
  onFavoriteToggle,
  onEdit,
  onDelete,
}: WordCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <button
                onClick={onFavoriteToggle}
                className="text-muted-foreground hover:text-yellow-500 transition-colors"
              >
                <Star
                  className={cn(
                    "h-4 w-4",
                    isFavorite && "fill-yellow-500 text-yellow-500"
                  )}
                />
              </button>
              <h3 className="text-lg font-bold">{word}</h3>
              <TTSButton text={word} className="h-8 w-8" />
            </div>
            {reading && (
              <p className="text-sm text-muted-foreground">{reading}</p>
            )}
            <p className="mt-1">{meaning}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge variant="secondary" className={statusColors[status]}>
              {status} {mastery}%
            </Badge>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onEdit}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive"
                onClick={onDelete}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

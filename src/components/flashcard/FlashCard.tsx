import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import TTSButton from "@/components/common/TTSButton";

interface FlashCardProps {
  front: string;
  back: string;
  hint?: string;
  onFlip?: (isFlipped: boolean) => void;
}

export default function FlashCard({ front, back, hint, onFlip }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    const newFlipped = !isFlipped;
    setIsFlipped(newFlipped);
    onFlip?.(newFlipped);
  };

  return (
    <div className="perspective-1000 w-full max-w-md mx-auto">
      <div
        onClick={handleFlip}
        className={cn(
          "relative cursor-pointer transition-transform duration-500",
          "transform-style-preserve-3d",
          isFlipped && "rotate-y-180"
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <Card
          className={cn(
            "min-h-[250px] flex items-center justify-center",
            "backface-hidden"
          )}
          style={{
            backfaceVisibility: "hidden",
          }}
        >
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-2">
              <p className="text-3xl font-bold">{front}</p>
              <TTSButton text={front} className="h-10 w-10" />
            </div>
            {hint && !isFlipped && (
              <p className="mt-4 text-sm text-muted-foreground">Tap to flip</p>
            )}
          </CardContent>
        </Card>

        {/* Back */}
        <Card
          className={cn(
            "min-h-[250px] flex items-center justify-center",
            "absolute inset-0 backface-hidden"
          )}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <CardContent className="p-8 text-center">
            <p className="text-2xl font-semibold">{back}</p>
            {hint && (
              <p className="mt-4 text-sm text-muted-foreground">{hint}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTTS } from "@/hooks/useTTS";
import { cn } from "@/lib/utils";

interface TTSButtonProps {
  text: string;
  size?: "sm" | "default" | "lg" | "icon";
  variant?: "default" | "ghost" | "outline" | "secondary";
  className?: string;
}

export default function TTSButton({
  text,
  size = "icon",
  variant = "ghost",
  className,
}: TTSButtonProps) {
  const { speak, stop, isSpeaking, isSupported } = useTTS();

  if (!isSupported) {
    return null;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleClick}
      className={cn("shrink-0", className)}
      title={isSpeaking ? "Stop" : "Listen"}
    >
      {isSpeaking ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
    </Button>
  );
}

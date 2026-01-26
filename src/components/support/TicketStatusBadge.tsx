import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TicketStatusBadgeProps {
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  className?: string;
}

const statusConfig = {
  OPEN: {
    variant: "default" as const,
    className: "bg-blue-500 hover:bg-blue-600",
  },
  IN_PROGRESS: {
    variant: "default" as const,
    className: "bg-yellow-500 hover:bg-yellow-600",
  },
  RESOLVED: {
    variant: "default" as const,
    className: "bg-green-500 hover:bg-green-600",
  },
  CLOSED: {
    variant: "secondary" as const,
    className: "",
  },
};

export default function TicketStatusBadge({ status, className }: TicketStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant={config.variant}
      className={cn(config.className, className)}
    >
      {status.replace("_", " ")}
    </Badge>
  );
}

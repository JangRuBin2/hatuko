import { SupportTicket } from "@/hooks/useApi";
import TicketCard from "./TicketCard";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { Inbox } from "lucide-react";

interface TicketListProps {
  tickets: SupportTicket[];
  onClose: (id: string) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export default function TicketList({ tickets, onClose, onDelete, isLoading }: TicketListProps) {
  const t = useTranslations("support");

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-muted rounded w-1/4 mb-2" />
              <div className="h-3 bg-muted rounded w-3/4" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Inbox className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">{t("tickets.empty")}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onClose={onClose}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

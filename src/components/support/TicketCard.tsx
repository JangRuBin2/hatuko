import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SupportTicket } from "@/hooks/useApi";
import TicketStatusBadge from "./TicketStatusBadge";
import { useTranslations } from "next-intl";
import { X, Trash2, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface TicketCardProps {
  ticket: SupportTicket;
  onClose: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TicketCard({ ticket, onClose, onDelete }: TicketCardProps) {
  const t = useTranslations("support");

  const canClose = ticket.status === "OPEN" || ticket.status === "RESOLVED";
  const canDelete = ticket.status === "OPEN";

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <TicketStatusBadge status={ticket.status} />
              <span className="text-xs text-muted-foreground">
                {t(`contact.categories.${ticket.category}`)}
              </span>
            </div>
            <h4 className="font-medium mt-2 truncate">{ticket.subject}</h4>
            <p className="text-xs text-muted-foreground mt-1">
              {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
            </p>
          </div>
          <div className="flex gap-1">
            {canClose && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onClose(ticket.id)}
                title={t("tickets.close")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            {canDelete && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(ticket.id)}
                title={t("tickets.delete")}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2">{ticket.message}</p>

        {ticket.response && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium mb-1">
              <MessageSquare className="h-4 w-4" />
              {t("tickets.response")}
            </div>
            <p className="text-sm">{ticket.response}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

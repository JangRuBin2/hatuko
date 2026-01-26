import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";
import Layout from "@/components/common/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HelpCircle, MessageSquare } from "lucide-react";
import { toast } from "sonner";

import FAQAccordion from "@/components/support/FAQAccordion";
import ContactForm from "@/components/support/ContactForm";
import TicketList from "@/components/support/TicketList";
import DiscordBanner from "@/components/support/DiscordBanner";
import {
  useSupportTickets,
  createSupportTicket,
  closeSupportTicket,
  deleteSupportTicket,
} from "@/hooks/useApi";

export default function SupportPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const t = useTranslations("support");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { tickets, isLoading, mutate } = useSupportTickets();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const handleSubmitTicket = async (data: {
    subject: string;
    message: string;
    category: string;
  }) => {
    setIsSubmitting(true);
    try {
      await createSupportTicket(data);
      await mutate();
      toast.success(t("contact.form.success"));
    } catch (error) {
      toast.error(t("contact.form.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseTicket = async (id: string) => {
    try {
      await closeSupportTicket(id);
      await mutate();
      toast.success(t("tickets.closedSuccess"));
    } catch (error) {
      toast.error(t("contact.form.error"));
    }
  };

  const handleDeleteTicket = async (id: string) => {
    try {
      await deleteSupportTicket(id);
      await mutate();
      toast.success(t("tickets.deletedSuccess"));
    } catch (error) {
      toast.error(t("contact.form.error"));
    }
  };

  if (status === "loading") {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </Layout>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <Layout>
      <div className="container max-w-4xl py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="faq" className="mb-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="faq" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              {t("tabs.faq")}
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              {t("tabs.contact")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="faq" className="mt-6">
            <FAQAccordion />
          </TabsContent>

          <TabsContent value="contact" className="mt-6 space-y-8">
            <ContactForm onSubmit={handleSubmitTicket} isSubmitting={isSubmitting} />

            <div>
              <h3 className="text-lg font-semibold mb-4">{t("tickets.title")}</h3>
              <TicketList
                tickets={tickets}
                onClose={handleCloseTicket}
                onDelete={handleDeleteTicket}
                isLoading={isLoading}
              />
            </div>
          </TabsContent>
        </Tabs>

        {/* Discord Banner */}
        <DiscordBanner discordUrl={process.env.NEXT_PUBLIC_DISCORD_URL} />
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

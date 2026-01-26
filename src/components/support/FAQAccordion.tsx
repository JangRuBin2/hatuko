import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslations } from "next-intl";

interface FAQItem {
  key: string;
  question: string;
  answer: string;
}

interface FAQCategory {
  key: string;
  label: string;
  items: FAQItem[];
}

export default function FAQAccordion() {
  const t = useTranslations("support");

  const faqCategories: FAQCategory[] = [
    {
      key: "account",
      label: t("faq.categories.account"),
      items: [
        {
          key: "changeEmail",
          question: t("faq.items.changeEmail.question"),
          answer: t("faq.items.changeEmail.answer"),
        },
        {
          key: "resetProgress",
          question: t("faq.items.resetProgress.question"),
          answer: t("faq.items.resetProgress.answer"),
        },
        {
          key: "streakLost",
          question: t("faq.items.streakLost.question"),
          answer: t("faq.items.streakLost.answer"),
        },
      ],
    },
    {
      key: "learning",
      label: t("faq.categories.learning"),
      items: [
        {
          key: "offlineAccess",
          question: t("faq.items.offlineAccess.question"),
          answer: t("faq.items.offlineAccess.answer"),
        },
      ],
    },
    {
      key: "subscription",
      label: t("faq.categories.subscription"),
      items: [
        {
          key: "cancelSubscription",
          question: t("faq.items.cancelSubscription.question"),
          answer: t("faq.items.cancelSubscription.answer"),
        },
        {
          key: "refund",
          question: t("faq.items.refund.question"),
          answer: t("faq.items.refund.answer"),
        },
      ],
    },
    {
      key: "technical",
      label: t("faq.categories.technical"),
      items: [
        {
          key: "notLoading",
          question: t("faq.items.notLoading.question"),
          answer: t("faq.items.notLoading.answer"),
        },
        {
          key: "audioNotWorking",
          question: t("faq.items.audioNotWorking.question"),
          answer: t("faq.items.audioNotWorking.answer"),
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {faqCategories.map((category) => (
        <div key={category.key}>
          <h3 className="text-lg font-semibold mb-3">{category.label}</h3>
          <Accordion type="single" collapsible className="w-full">
            {category.items.map((item) => (
              <AccordionItem key={item.key} value={item.key}>
                <AccordionTrigger className="text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}

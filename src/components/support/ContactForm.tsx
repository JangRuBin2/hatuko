import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { Send } from "lucide-react";

interface ContactFormProps {
  onSubmit: (data: { subject: string; message: string; category: string }) => Promise<void>;
  isSubmitting: boolean;
}

const CATEGORIES = [
  "ACCOUNT",
  "BILLING",
  "BUG_REPORT",
  "FEATURE_REQUEST",
  "CONTENT",
  "OTHER",
] as const;

export default function ContactForm({ onSubmit, isSubmitting }: ContactFormProps) {
  const t = useTranslations("support");
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    category: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.message || !formData.category) return;
    await onSubmit(formData);
    setFormData({ subject: "", message: "", category: "" });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("contact.title")}</CardTitle>
        <CardDescription>{t("contact.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">{t("contact.form.category")}</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder={t("contact.form.categoryPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {t(`contact.categories.${category}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">{t("contact.form.subject")}</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder={t("contact.form.subjectPlaceholder")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">{t("contact.form.message")}</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder={t("contact.form.messagePlaceholder")}
              rows={5}
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || !formData.subject || !formData.message || !formData.category}
            className="w-full"
          >
            {isSubmitting ? (
              "..."
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {t("contact.form.submit")}
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

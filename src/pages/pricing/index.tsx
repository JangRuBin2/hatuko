import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { Check, X, Sparkles, Zap, Crown } from "lucide-react";
import Layout from "@/components/common/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";

type PlanFeature = {
  key: string;
  free: boolean | string;
  premium: boolean | string;
  pro: boolean | string;
};

const plans = [
  {
    id: "free",
    icon: Sparkles,
    price: 0,
    period: "forever",
    popular: false,
  },
  {
    id: "premium",
    icon: Zap,
    price: 9.99,
    period: "month",
    popular: true,
  },
  {
    id: "pro",
    icon: Crown,
    price: 19.99,
    period: "month",
    yearlyPrice: 149.99,
    popular: false,
  },
];

const featureKeys: PlanFeature[] = [
  { key: "lessons", free: "3", premium: "unlimited", pro: "unlimited" },
  { key: "flashcardDecks", free: "3", premium: "unlimited", pro: "unlimited" },
  { key: "vocabularyWords", free: "50", premium: "unlimited", pro: "unlimited" },
  { key: "aiTutor", free: "5", premium: "50", pro: "unlimited" },
  { key: "pronunciation", free: false, premium: true, pro: true },
  { key: "topikCourses", free: false, premium: true, pro: true },
  { key: "advancedStats", free: false, premium: true, pro: true },
  { key: "customScenarios", free: false, premium: true, pro: true },
  { key: "prioritySupport", free: false, premium: false, pro: true },
  { key: "tutorSessions", free: false, premium: false, pro: "2" },
];

export default function PricingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const t = useTranslations("pricing");
  const tCommon = useTranslations("common");

  // Temporarily disabled - redirect to dashboard
  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  // Return null while redirecting
  return null;

  const handleSelectPlan = (planId: string) => {
    if (!session) {
      router.push("/login");
      return;
    }

    if (planId === "free") {
      router.push("/dashboard");
      return;
    }

    // TODO: Implement Stripe checkout
    console.log(`Selected plan: ${planId}`);
    alert(t("comingSoon"));
  };

  const renderFeatureValue = (value: boolean | string, planId: string) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="h-5 w-5 text-green-500" />
      ) : (
        <X className="h-5 w-5 text-gray-300" />
      );
    }

    if (value === "unlimited") {
      return <span className="font-medium text-green-600">{t("unlimited")}</span>;
    }

    return <span className="font-medium">{value}{planId === "aiTutor" || planId === "tutorSessions" ? t("perDay") : ""}</span>;
  };

  return (
    <Layout>
      <div className="py-8 px-4 mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            {t("title")}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isPremium = plan.id === "premium";

            return (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col",
                  isPremium && "border-primary shadow-lg scale-105"
                )}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    {t("mostPopular")}
                  </Badge>
                )}

                <CardHeader className="text-center pb-2">
                  <div className={cn(
                    "mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full",
                    plan.id === "free" && "bg-gray-100 text-gray-600",
                    plan.id === "premium" && "bg-primary/10 text-primary",
                    plan.id === "pro" && "bg-amber-100 text-amber-600"
                  )}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl">{t(`plans.${plan.id}.name`)}</CardTitle>
                  <CardDescription>{t(`plans.${plan.id}.description`)}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1">
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold">
                        {plan.price === 0 ? t("free") : `$${plan.price}`}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-muted-foreground">/{t("month")}</span>
                      )}
                    </div>
                    {plan.yearlyPrice && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("orYearly", { price: plan.yearlyPrice })}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3">
                    {featureKeys.map((feature) => {
                      const value = feature[plan.id as keyof typeof feature];
                      if (typeof value === "string" && value === feature.key) return null;

                      return (
                        <li key={feature.key} className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-6">
                            {renderFeatureValue(value as boolean | string, feature.key)}
                          </div>
                          <span className={cn(
                            "text-sm",
                            (value === false) && "text-muted-foreground"
                          )}>
                            {t(`features.${feature.key}`)}
                            {typeof value === "string" && value !== "unlimited" && (
                              <span className="text-muted-foreground">
                                {" "}({value}{feature.key === "aiTutor" ? t("perDay") : feature.key === "tutorSessions" ? t("perMonth") : t("perLevel")})
                              </span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    variant={isPremium ? "default" : "outline"}
                    size="lg"
                    onClick={() => handleSelectPlan(plan.id)}
                  >
                    {plan.price === 0 ? t("getStarted") : t("subscribe")}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">{t("compareTitle")}</h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-4 font-medium">{t("feature")}</th>
                  <th className="text-center py-4 px-4 font-medium">{t("plans.free.name")}</th>
                  <th className="text-center py-4 px-4 font-medium bg-primary/5">{t("plans.premium.name")}</th>
                  <th className="text-center py-4 px-4 font-medium">{t("plans.pro.name")}</th>
                </tr>
              </thead>
              <tbody>
                {featureKeys.map((feature) => (
                  <tr key={feature.key} className="border-b">
                    <td className="py-4 px-4">{t(`features.${feature.key}`)}</td>
                    <td className="py-4 px-4 text-center">
                      {renderFeatureValue(feature.free, feature.key)}
                    </td>
                    <td className="py-4 px-4 text-center bg-primary/5">
                      {renderFeatureValue(feature.premium, feature.key)}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {renderFeatureValue(feature.pro, feature.key)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">{t("faq.title")}</h2>

          <div className="space-y-6">
            {["cancel", "payment", "refund", "upgrade"].map((faqKey) => (
              <div key={faqKey} className="border-b pb-6">
                <h3 className="font-semibold mb-2">{t(`faq.${faqKey}.question`)}</h3>
                <p className="text-muted-foreground">{t(`faq.${faqKey}.answer`)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-muted rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">{t("cta.title")}</h2>
          <p className="text-muted-foreground mb-6">{t("cta.description")}</p>
          <Button size="lg" onClick={() => handleSelectPlan("premium")}>
            {t("cta.button")}
          </Button>
        </div>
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

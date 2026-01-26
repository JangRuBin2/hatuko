import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import SEO from "@/components/common/SEO";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { getI18nProps } from "@/lib/i18n";
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import { GetStaticPropsContext } from "next";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function LandingPage() {
  const { status } = useSession();
  const router = useRouter();
  const { login } = useAuth();
  const t = useTranslations();

  const features = [
    {
      icon: BookOpen,
      titleKey: "landing.features.lessons.title",
      descKey: "landing.features.lessons.description",
    },
    {
      icon: GraduationCap,
      titleKey: "landing.features.flashcards.title",
      descKey: "landing.features.flashcards.description",
    },
    {
      icon: MessageCircle,
      titleKey: "landing.features.tutor.title",
      descKey: "landing.features.tutor.description",
    },
    {
      icon: BarChart3,
      titleKey: "landing.features.progress.title",
      descKey: "landing.features.progress.description",
    },
  ];

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, router]);

  if (status === "loading") {
    return null;
  }

  return (
    <>
      <SEO
        description="Learn Korean the fun way with personalized lessons, smart flashcards, and AI-powered conversation practice. Start your Korean language journey today!"
      />
      <div className="min-h-screen bg-background">
        {/* Header */}
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            hatuko
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/pricing"
              className="text-sm font-medium hover:text-primary"
            >
              {t("nav.pricing")}
            </Link>
            <LanguageSwitcher />
            <Button onClick={() => login()}>{t("nav.login")}</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            {t("landing.hero.title")}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            {t("landing.hero.subtitle")}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" onClick={() => login()}>
              {t("landing.hero.cta")}
            </Button>
            <Link href="/pricing" className="text-sm font-semibold leading-6">
              {t("nav.pricing")} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            {t("landing.features.title")}
          </h2>
        </div>
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="mt-4">{t(feature.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t(feature.descKey)}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <div className="mx-auto max-w-2xl rounded-2xl bg-primary/5 px-8 py-16 text-center">
          <h2 className="text-2xl font-bold">{t("landing.hero.title")}</h2>
          <p className="mt-4 text-muted-foreground">
            {t("landing.hero.subtitle")}
          </p>
          <Button size="lg" className="mt-8" onClick={() => login()}>
            {t("landing.hero.cta")}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container flex h-16 items-center justify-between text-sm text-muted-foreground">
          <p>© 2026 hatuko. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}

export async function getStaticProps(context: GetStaticPropsContext) {
  return {
    props: {
      ...(await getI18nProps(context)),
    },
  };
}

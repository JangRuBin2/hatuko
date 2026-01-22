import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Link from "next/link";
import { BookOpen, GraduationCap, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

const features = [
  {
    icon: BookOpen,
    title: "Structured Lessons",
    description: "Learn Korean step by step with organized lessons covering Hangul, grammar, and conversation.",
  },
  {
    icon: GraduationCap,
    title: "Flashcard System",
    description: "Master vocabulary with spaced repetition flashcards that adapt to your learning pace.",
  },
  {
    icon: MessageCircle,
    title: "AI Tutor",
    description: "Practice conversations with an AI tutor in various real-life scenarios.",
  },
];

export default function LandingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { login } = useAuth();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, router]);

  if (status === "loading") {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            hatuko
          </Link>
          <Button onClick={() => login()}>Login</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Learn Korean the Fun Way
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Start your Korean journey with personalized lessons, flashcards, and AI-powered
            conversation practice. Perfect for K-pop and K-drama fans!
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" onClick={() => login()}>
              Get Started Free
            </Button>
            <Link href="#features" className="text-sm font-semibold leading-6">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Everything you need to learn Korean</h2>
          <p className="mt-4 text-muted-foreground">
            Our comprehensive platform makes learning Korean enjoyable and effective.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <div className="mx-auto max-w-2xl rounded-2xl bg-primary/5 px-8 py-16 text-center">
          <h2 className="text-2xl font-bold">Ready to start learning?</h2>
          <p className="mt-4 text-muted-foreground">
            Join thousands of learners and begin your Korean journey today.
          </p>
          <Button size="lg" className="mt-8" onClick={() => login()}>
            Start Learning for Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container flex h-16 items-center justify-between text-sm text-muted-foreground">
          <p>© 2025 hatuko. All rights reserved.</p>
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
  );
}

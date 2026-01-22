import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/router";
import { useCallback } from "react";

export function useAuth() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const isLoading = status === "loading";
  const isAuthenticated = status === "authenticated";
  const user = session?.user;

  const login = useCallback(async (callbackUrl?: string) => {
    await signIn("google", { callbackUrl: callbackUrl || "/dashboard" });
  }, []);

  const logout = useCallback(async () => {
    await signOut({ callbackUrl: "/" });
  }, []);

  const requireAuth = useCallback(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  return {
    user,
    session,
    isLoading,
    isAuthenticated,
    login,
    logout,
    requireAuth,
  };
}

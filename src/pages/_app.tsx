import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/sonner";
import { NextIntlClientProvider } from "next-intl";
import { useRouter } from "next/router";

export default function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const router = useRouter();

  return (
    <SessionProvider session={session}>
      <NextIntlClientProvider
        locale={router.locale}
        timeZone="Asia/Seoul"
        messages={pageProps.messages}
        onError={(error) => {
          // Log missing messages in development only
          if (process.env.NODE_ENV === 'development') {
            console.warn(error.message);
          }
        }}
        getMessageFallback={({ key }) => key}
      >
        <Component {...pageProps} />
        <Toaster position="top-right" />
      </NextIntlClientProvider>
    </SessionProvider>
  );
}

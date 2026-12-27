import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/common/components/ui/sonner";
import TanstackProvider from "@/common/provider/TanstackProvider";

export const metadata: Metadata = {
  title: "JobXpa",
  description: "Find verified jobs and apply in seconds on JobXpa.",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning >
      <body className="min-h-dvh flex flex-col scrollbar-prop">
        <TanstackProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <Toaster richColors position="top-center" />
          </ThemeProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}

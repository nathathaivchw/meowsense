import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MeowSense – Cat Behavior Insight System",
  description:
    "Your virtual cat companion. Monitor, interact, and understand your simulated cat with AI-powered insights.",
  keywords: ["virtual cat", "cat simulation", "pet app", "AI cat"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-cream-50 min-h-screen`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

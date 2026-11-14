import Sidebar from "@/components/Sidebar";
import AnimatedWrapper from "@/components/AnimatedWrapper";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Aman Agarwal",
  description:
    "AI Engineer & Entrepreneur. Building intelligent software products and startups.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} dark`}
      suppressHydrationWarning
    >
      <body
        className={`bg-background text-foreground ${inter.className} min-h-screen`}
      >
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 lg:pl-56 min-w-0 overflow-x-hidden">
            <AnimatedWrapper>{children}</AnimatedWrapper>
          </main>
        </div>
      </body>
    </html>
  );
}

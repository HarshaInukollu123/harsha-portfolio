import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Harsha | Agentic AI Developer",
  description:
    "Portfolio of Harsha, an Application Programmer moving into agentic AI: LangGraph, multi-agent systems and hybrid RAG.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body>
        <div className="mx-auto flex max-w-[1120px] flex-col gap-22 px-6">
          <Nav />
          <main className="flex flex-col gap-22">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

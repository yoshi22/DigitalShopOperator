// @ts-nocheck
import { Noto_Sans_JP, Inter } from "next/font/google";
import "./globals.css";
import SessionProvider from "./_components/SessionProvider";
import { auth } from "../lib/auth";

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "デジタル店長 — 店舗のオンライン運用をAIで支援",
  description: "Googleマップ、口コミ返信、投稿運用、月次レポートまで。AI店長がまとめて支援します。",
};

export default async function RootLayout({ children }) {
  const session = await auth();
  return (
    <html lang="ja" data-accent="green" className={`${noto.variable} ${inter.variable}`}>
      <body>
        <SessionProvider session={session}>{children}</SessionProvider>
      </body>
    </html>
  );
}

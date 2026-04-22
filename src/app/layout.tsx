import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/header/Header";
import Messeger from "@/components/layout/messeger/Messeger";
import Footer from "@/components/layout/footer/Footer";

export const metadata: Metadata = {
  title: "Korivo Sistema",
  description: "Gerenciamento Financeiro, controle toda suas movimentações fianceiras em um único Sistema.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={``}>
      <Header />
      <body className="min-h-full flex flex-col">{children}</body>
      <Messeger />
      <Footer />
    </html>
  );
}

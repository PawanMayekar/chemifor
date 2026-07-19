import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollContext from "@/components/ScrollContext";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CHEMIFOR | Applied Chemistry & Engineering",
    template: "%s | CHEMIFOR",
  },
  description:
    "Helping engineering and manufacturing organizations improve chemical safety, environmental protection, sustainability and manufacturing performance through independent technical expertise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body
        className={`${GeistSans.className} flex min-h-full flex-col font-sans`}
      >
        <ScrollContext>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ScrollContext>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Syne } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollContext from "@/components/ScrollContext";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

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
    <html lang="en" className={`${syne.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <ScrollContext>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ScrollContext>
      </body>
    </html>
  );
}

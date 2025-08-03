import type { Metadata } from "next";
import { Inter, Lora, Cinzel, Cinzel_Decorative } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const cinzel_decorative = Cinzel_Decorative({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cinzel_decorative",
});

export const metadata: Metadata = {
  title: "Lexaryn",
  description: "A Research and Writing Studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${cinzel.variable} ${cinzel_decorative.variable}`}
    >
      <body className="bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}

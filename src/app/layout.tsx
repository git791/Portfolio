import type { Metadata } from "next";
import {
  Big_Shoulders,
  Atkinson_Hyperlegible_Next,
  Martian_Mono,
  Anek_Devanagari,
  Anek_Kannada,
} from "next/font/google";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const anekDevanagari = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

const anekKannada = Anek_Kannada({
  subsets: ["kannada", "latin"],
  weight: ["400", "600"],
  variable: "--font-kannada",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammed Ayaan Adil Ahmed — Signal Line",
  description:
    "Portfolio of Mohammed Ayaan Adil Ahmed, third-year CSE student and Agentic AI and Backend Developer in Bengaluru. I build AI agents and backends that check their work before they act.",
  keywords: [
    "Mohammed Ayaan Adil Ahmed",
    "Agentic AI",
    "Backend Developer",
    "Bengaluru",
    "Python",
    "TypeScript",
    "FastAPI",
    "AWS",
  ],
  authors: [{ name: "Mohammed Ayaan Adil Ahmed" }],
  openGraph: {
    title: "Mohammed Ayaan Adil Ahmed — Signal Line",
    description:
      "I build AI agents and backends that check their work before they act.",
    type: "website",
    images: [
      {
        url: "/images/profile.jpeg",
        width: 800,
        height: 800,
        alt: "Mohammed Ayaan Adil Ahmed",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Ayaan Adil Ahmed — Signal Line",
    description:
      "I build AI agents and backends that check their work before they act.",
    images: ["/images/profile.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${atkinson.variable} ${martianMono.variable} ${anekDevanagari.variable} ${anekKannada.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

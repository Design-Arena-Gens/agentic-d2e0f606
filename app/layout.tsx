import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-d2e0f606.vercel.app"),
  title: "₹1 Lakh Month Blueprint | Digital Dhandha Hinglish Playbook",
  description:
    "Zero se start karo: bina skill, bina audience, bina marketing ke online $1000 banane ka Hinglish roadmap. Hyper-focused execution, real tools, aur mindset rewiring."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-body bg-ink text-soft">
        {children}
        <footer className="py-8 text-center text-xs text-soft/70">
          Built for the ultra-rare action takers. Karo ya dekho.
        </footer>
      </body>
    </html>
  );
}

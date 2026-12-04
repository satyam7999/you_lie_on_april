import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AmbienceProvider } from "@/components/layout/AmbienceProvider";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import TabTitleMarquee from "@/components/layout/TabTitleMarquee";
import CustomCursor from "@/components/layout/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "Your Lie in April — From Monochrome Silence to Spring Resonance",
  description:
    "An editorial interactive tribute inspired by Shigatsu wa Kimi no Uso. Explore the story, ensemble, classical repertoire, and final letter.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="film-grain bg-ivory text-obsidian antialiased selection:bg-sakura/40">
        <CustomCursor />
        <TabTitleMarquee />
        <AmbienceProvider>
          <SmoothScroll>
            <div className="relative min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </div>
          </SmoothScroll>
        </AmbienceProvider>
      </body>
    </html>
  );
}

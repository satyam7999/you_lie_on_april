import HeroSection from "@/components/home/HeroSection";
import QuoteMarquee from "@/components/home/QuoteMarquee";
import MonochromePreview from "@/components/home/MonochromePreview";
import NavigationHub from "@/components/home/NavigationHub";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuoteMarquee />
      <MonochromePreview />
      <NavigationHub />
    </>
  );
}

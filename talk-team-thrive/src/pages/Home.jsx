import HeroSection from "../components/home/HeroSection";
import TopicsPreview from "../components/home/TopicsPreview";
import AudienceSection from "../components/home/AudienceSection";
import CTABanner from "../components/home/CTABanner";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TopicsPreview />
      <AudienceSection />
      <CTABanner />
    </div>
  );
}
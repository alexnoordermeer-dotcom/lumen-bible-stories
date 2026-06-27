import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StoriesSection from "@/components/StoriesSection";
import AudienceSection from "@/components/AudienceSection";
import SubscribeSection from "@/components/SubscribeSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <StoriesSection />
      <AudienceSection />
      <SubscribeSection />
      <Footer />
    </div>
  );
};

export default Index;

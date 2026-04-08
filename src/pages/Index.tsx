import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PriceCalculator } from "@/components/PriceCalculator";
import { ProcessSection } from "@/components/ProcessSection";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { CTABanner } from "@/components/CTABanner";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PriceCalculator />
      <ProcessSection />
      <BeforeAfterGallery />
      <ReviewsSection />
      <CTABanner />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;

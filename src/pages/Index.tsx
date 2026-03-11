import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import OffersSection from "@/components/OffersSection";
import PizzaSizesSection from "@/components/PizzaSizesSection";
import MenuSection from "@/components/MenuSection";
import DeliverySection from "@/components/DeliverySection";
import ContactFormSection from "@/components/ContactFormSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <OffersSection />
      <PizzaSizesSection />
      <MenuSection />
      <DeliverySection />
      <ContactFormSection />
      <FooterSection />
    </div>
  );
};

export default Index;

import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

/**
 * Home Page - SparkleStep Landing Page
 * Design: Minimalis Luxury dengan Asymmetric Layout
 * 
 * Struktur:
 * 1. Hero Section - Headline menarik dengan CTA
 * 2. Services Section - Daftar layanan premium
 * 3. Advantages Section - Keunggulan SparkleStep
 * 4. Pricing Section - Daftar harga yang transparan
 * 5. Footer - Informasi kontak dan links
 * 6. WhatsApp Button - Floating button untuk pemesanan
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Advantages Section */}
      <AdvantagesSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}

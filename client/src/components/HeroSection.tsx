import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

/**
 * Hero Section - SparkleStep
 * Design: Minimalis Luxury dengan Asymmetric Layout
 * - Teks besar di kiri dengan negative space
 * - Hero image di kanan dengan water droplets effect
 * - CTA button dengan gold accent
 */
export default function HeroSection() {
  const handleOrderClick = () => {
    const whatsappNumber = "62812345678"; // Ganti dengan nomor WhatsApp yang sebenarnya
    const message = encodeURIComponent("Halo SparkleStep! Saya ingin memesan jasa cuci sepatu.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Background gradient subtle */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-gray-50 pointer-events-none" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 w-fit">
              <div className="h-1 w-8 bg-[#001F3F]" />
              <span className="text-sm font-medium text-[#001F3F] tracking-wide">
                JASA CUCI SEPATU PREMIUM
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1A1A1A] leading-tight">
                Sepatu Anda,
                <br />
                <span className="text-[#001F3F]">Kilau Sempurna</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-md">
              Layanan cuci sepatu premium dengan teknologi terkini. Kami jemput, kami bersihkan, kami antar kembali ke tangan Anda.
            </p>

            {/* Features List */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#D4AF37] flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <span className="text-gray-700">Jemput dan antar gratis ke rumah Anda</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#D4AF37] flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <span className="text-gray-700">Cairan pembersih khusus premium</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#D4AF37] flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <span className="text-gray-700">Garansi cuci ulang jika tidak puas</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <Button
                onClick={handleOrderClick}
                className="bg-[#D4AF37] hover:bg-[#C49A2E] text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
              >
                Pesan Sekarang
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative flex items-center justify-center lg:justify-end animate-fade-in-delay">
            {/* Decorative circle background */}
            <div className="absolute w-96 h-96 bg-gradient-to-br from-[#F5F5F5] to-[#E8E8E8] rounded-full blur-3xl opacity-60 -z-10" />

            {/* Hero Image */}
            <div className="relative w-full max-w-md">
              <img
                src="/images/hero-background.jpg"
                alt="Premium White Sneaker with Navy Accents"
                className="w-full h-auto object-cover rounded-2xl shadow-2xl"
              />

              {/* Floating badge - Jemput Antar */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-gray-100 animate-bounce-slow">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#D4AF37] rounded-full" />
                  <span className="text-sm font-semibold text-[#1A1A1A]">Jemput & Antar</span>
                </div>
              </div>

              {/* Floating badge - Garansi */}
              <div className="absolute -top-4 -right-4 bg-[#001F3F] text-white rounded-xl shadow-xl p-4 animate-bounce-slow" style={{ animationDelay: "0.5s" }}>
                <div className="text-center">
                  <div className="text-lg font-bold">100%</div>
                  <div className="text-xs">Garansi Puas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#001F3F] to-transparent opacity-20" />
    </section>
  );
}

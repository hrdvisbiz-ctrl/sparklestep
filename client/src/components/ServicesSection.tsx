import { Sparkles, Droplet, Palette } from "lucide-react";

/**
 * Services Section - SparkleStep
 * Design: Minimalis Luxury dengan Asymmetric Grid
 * - 3 layanan dalam grid asimetris
 * - Custom icons dengan stroke minimalis
 * - Hover effects yang subtle namun elegant
 */

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  features: string[];
}

const services: Service[] = [
  {
    id: "deep-clean",
    title: "Deep Clean",
    description: "Pembersihan mendalam dengan teknologi steam dan cairan khusus untuk menghilangkan noda membandel.",
    icon: <Droplet className="w-8 h-8" />,
    image: "/images/service-deep-clean.jpg",
    features: ["Pembersih mendalam", "Menghilangkan noda", "Teknologi steam"],
  },
  {
    id: "unyellowing",
    title: "Unyellowing",
    description: "Mengembalikan warna putih asli sepatu yang menguning. Hasil maksimal dengan bahan-bahan premium.",
    icon: <Sparkles className="w-8 h-8" />,
    image: "/images/service-unyellowing.jpg",
    features: ["Menghilangkan kuning", "Warna putih cemerlang", "Hasil tahan lama"],
  },
  {
    id: "repaint",
    title: "Repaint",
    description: "Kustomisasi warna dan desain sepatu Anda dengan cat berkualitas tinggi dan tahan lama.",
    icon: <Palette className="w-8 h-8" />,
    image: "/images/service-repaint.jpg",
    features: ["Desain custom", "Cat premium", "Tahan lama"],
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50 to-transparent pointer-events-none" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <div className="h-1 w-8 bg-[#001F3F]" />
            <span className="text-sm font-medium text-[#001F3F] tracking-wide">LAYANAN KAMI</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A1A]">
            Solusi Lengkap untuk Sepatu Anda
          </h2>
          <p className="text-lg text-gray-600">
            Dari pembersihan dasar hingga kustomisasi premium, kami punya semuanya.
          </p>
        </div>

        {/* Services Grid - Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative animate-fade-in"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Card Container */}
              <div className="h-full flex flex-col bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-[#001F3F] hover:shadow-xl transition-all duration-300">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content Container */}
                <div className="flex-1 p-6 lg:p-8 flex flex-col">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-[#001F3F] mb-4 group-hover:bg-[#D4AF37] group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 pt-4 border-t border-gray-100">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative line on hover */}
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

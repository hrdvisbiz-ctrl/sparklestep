import { Shield, Truck, Award, Zap } from "lucide-react";

/**
 * Advantages Section - SparkleStep
 * Design: Minimalis Luxury dengan Feature Boxes
 * - 4 keunggulan utama dengan icons
 * - Subtle borders dan hover effects
 * - Clean typography hierarchy
 */

interface Advantage {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const advantages: Advantage[] = [
  {
    id: "special-liquid",
    title: "Cairan Pembersih Khusus",
    description: "Menggunakan formula pembersih premium yang aman untuk semua jenis material sepatu, dari canvas hingga kulit asli.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: "guarantee",
    title: "Garansi Cuci Ulang",
    description: "Jika Anda tidak puas dengan hasil, kami akan mencuci ulang sepatu Anda tanpa biaya tambahan hingga Anda puas.",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    id: "free-delivery",
    title: "Jemput & Antar Gratis",
    description: "Layanan jemput dan antar gratis ke rumah Anda di seluruh area Jakarta dan sekitarnya tanpa minimum pembelian.",
    icon: <Truck className="w-6 h-6" />,
  },
  {
    id: "professional",
    title: "Tim Profesional Berpengalaman",
    description: "Dipercaya oleh ribuan pelanggan dengan pengalaman lebih dari 5 tahun dalam industri perawatan sepatu premium.",
    icon: <Award className="w-6 h-6" />,
  },
];

export default function AdvantagesSection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#F5F5F5] rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E8E8E8] rounded-full blur-3xl opacity-30 -z-10" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <div className="h-1 w-8 bg-[#001F3F]" />
            <span className="text-sm font-medium text-[#001F3F] tracking-wide">KEUNGGULAN KAMI</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A1A]">
            Mengapa Memilih SparkleStep?
          </h2>
          <p className="text-lg text-gray-600">
            Kami berkomitmen memberikan layanan terbaik dengan standar kualitas internasional.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {advantages.map((advantage, index) => (
            <div
              key={advantage.id}
              className="group relative animate-fade-in"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Card */}
              <div className="relative bg-white rounded-xl border border-gray-100 p-8 lg:p-10 hover:border-[#001F3F] hover:shadow-lg transition-all duration-300">
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon Container */}
                <div className="w-14 h-14 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-[#001F3F] mb-6 group-hover:bg-[#D4AF37] group-hover:text-white transition-all duration-300">
                  {advantage.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">
                  {advantage.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {advantage.description}
                </p>

                {/* Decorative dot */}
                <div className="absolute bottom-6 right-6 w-2 h-2 bg-[#D4AF37] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

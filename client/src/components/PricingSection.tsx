import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Pricing Section - SparkleStep
 * Design: Minimalis Luxury dengan Clean Table
 * - Tabel harga yang rapi dan mudah dibaca
 * - Highlight untuk paket populer
 * - Responsive design untuk mobile
 */

interface PricingItem {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
}

const pricingItems: PricingItem[] = [
  {
    id: "basic",
    name: "Deep Clean",
    price: 89000,
    description: "Pembersihan standar untuk sepatu sehari-hari",
    features: [
      "Pembersihan mendalam",
      "Penghilang noda ringan",
      "Pengeringan standar",
      "Packaging premium",
    ],
  },
  {
    id: "premium",
    name: "Premium Clean",
    price: 149000,
    description: "Pembersihan intensif dengan treatment khusus",
    features: [
      "Pembersihan mendalam + steam",
      "Penghilang noda membandel",
      "Proteksi anti noda",
      "Packaging premium",
      "Gratis jemput antar",
    ],
    popular: true,
  },
  {
    id: "unyellowing",
    name: "Unyellowing",
    price: 129000,
    description: "Mengembalikan warna putih asli sepatu",
    features: [
      "Proses unyellowing premium",
      "Warna putih cemerlang",
      "Perlindungan warna",
      "Packaging premium",
    ],
  },
  {
    id: "repaint",
    name: "Custom Repaint",
    price: 199000,
    description: "Kustomisasi desain dan warna sepatu",
    features: [
      "Desain custom unlimited",
      "Cat berkualitas tinggi",
      "Konsultasi gratis",
      "Garansi hasil",
      "Packaging premium",
    ],
  },
];

export default function PricingSection() {
  const handleOrderClick = (packageName: string) => {
    const whatsappNumber = "62812345678";
    const message = encodeURIComponent(`Halo SparkleStep! Saya ingin memesan paket ${packageName}.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white pointer-events-none" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <div className="h-1 w-8 bg-[#001F3F]" />
            <span className="text-sm font-medium text-[#001F3F] tracking-wide">DAFTAR HARGA</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A1A]">
            Harga Transparan & Terjangkau
          </h2>
          <p className="text-lg text-gray-600">
            Pilih paket yang sesuai dengan kebutuhan sepatu Anda. Semua harga sudah termasuk jemput antar.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pricingItems.map((item, index) => (
            <div
              key={item.id}
              className={`relative group animate-fade-in ${
                item.popular ? "lg:scale-105" : ""
              }`}
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Popular badge */}
              {item.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <div className="bg-[#D4AF37] text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide">
                    PALING POPULER
                  </div>
                </div>
              )}

              {/* Card */}
              <div
                className={`h-full flex flex-col bg-white rounded-xl border p-8 transition-all duration-300 ${
                  item.popular
                    ? "border-[#D4AF37] shadow-xl"
                    : "border-gray-100 hover:border-[#001F3F] hover:shadow-lg"
                }`}
              >
                {/* Top accent line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent ${
                    item.popular ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  } transition-opacity duration-300`}
                />

                {/* Package Name */}
                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-6">
                  {item.description}
                </p>

                {/* Price */}
                <div className="mb-8 pb-8 border-b border-gray-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-[#001F3F]">
                      Rp{(item.price / 1000).toFixed(0)}k
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">per sepatu</p>
                </div>

                {/* Features */}
                <div className="flex-1 space-y-4 mb-8">
                  {item.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => handleOrderClick(item.name)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    item.popular
                      ? "bg-[#D4AF37] hover:bg-[#C49A2E] text-white"
                      : "bg-[#F5F5F5] hover:bg-[#001F3F] text-[#001F3F] hover:text-white border border-gray-200 hover:border-[#001F3F]"
                  }`}
                >
                  Pesan Sekarang
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 p-8 bg-[#F5F5F5] rounded-xl border border-gray-200 text-center">
          <p className="text-gray-700">
            <span className="font-semibold text-[#001F3F]">Catatan:</span> Harga di atas adalah untuk satu pasang sepatu. Diskon khusus tersedia untuk pemesanan paket bundle atau pelanggan setia. Hubungi kami untuk informasi lebih lanjut.
          </p>
        </div>
      </div>
    </section>
  );
}

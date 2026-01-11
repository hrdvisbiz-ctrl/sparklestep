import { MapPin, Phone, Mail, Clock } from "lucide-react";

/**
 * Footer - SparkleStep
 * Design: Minimalis Luxury dengan Contact Information
 * - Informasi kontak yang lengkap
 * - Social media links
 * - Copyright dan legal links
 */

export default function Footer() {
  return (
    <footer className="bg-[#001F3F] text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#001F3F] to-[#000F1F] pointer-events-none" />

      <div className="relative">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-[#D4AF37] mb-2">SparkleStep</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Jasa cuci sepatu premium dengan standar internasional. Membuat sepatu Anda bersinar seperti baru.
                </p>
              </div>
            </div>

            {/* Services Column */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-6">Layanan</h4>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li>
                  <a href="#services" className="hover:text-[#D4AF37] transition-colors">
                    Deep Clean
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D4AF37] transition-colors">
                    Unyellowing
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D4AF37] transition-colors">
                    Repaint Custom
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#D4AF37] transition-colors">
                    Daftar Harga
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-6">Perusahaan</h4>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-[#D4AF37] transition-colors">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#D4AF37] transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#D4AF37] transition-colors">
                    Kebijakan Privasi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#D4AF37] transition-colors">
                    Syarat & Ketentuan
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-6">Hubungi Kami</h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-300">+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-300">info@sparklestep.id</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-300">Jakarta Selatan, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-300">Senin - Minggu: 08:00 - 20:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom Footer */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2024 SparkleStep. Semua hak dilindungi.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                Facebook
              </a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { MessageCircle } from "lucide-react";
import { useState } from "react";

/**
 * WhatsApp Floating Button - SparkleStep
 * Design: Minimalis Luxury dengan Floating Action Button
 * - Fixed button di bottom-right
 * - Pulse animation untuk menarik perhatian
 * - Tooltip yang muncul saat hover
 */

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsAppClick = () => {
    const whatsappNumber = "62812345678";
    const message = encodeURIComponent("Halo SparkleStep! Saya ingin bertanya tentang layanan Anda.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] hover:bg-[#1EA853] text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 group"
        aria-label="Chat dengan WhatsApp"
      >
        {/* Pulse animation background */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-pulse opacity-75" />

        {/* Icon */}
        <MessageCircle className="w-8 h-8 relative z-10" />
      </button>

      {/* Tooltip */}
      {isHovered && (
        <div className="fixed bottom-28 right-8 z-50 bg-[#1A1A1A] text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg animate-fade-in">
          Chat dengan kami
          <div className="absolute bottom-0 right-4 transform translate-y-full w-2 h-2 bg-[#1A1A1A] rotate-45" />
        </div>
      )}
    </>
  );
}

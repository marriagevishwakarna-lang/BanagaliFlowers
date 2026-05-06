import { motion } from 'motion/react';
import { MessageCircle, Phone, Instagram, MapPin } from 'lucide-react';

export function StickyActions() {
  return (
    <>
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/919770367903"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#25D366]/50 transition-all"
      >
        <MessageCircle className="text-white" size={28} />
      </motion.a>

      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-[#1A0F14] border-t-2 border-[#FF4FA3]/20 dark:border-[#FFD700]/20 shadow-2xl"
      >
        <div className="grid grid-cols-4 gap-2 p-3">
          <a
            href="tel:+919770367903"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#FFF0F5] dark:hover:bg-[#0B0B0B] transition-colors"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center">
              <Phone className="text-white" size={18} />
            </div>
            <span className="text-xs text-[#1A0F14] dark:text-[#FFD700]">Call</span>
          </a>

          <a
            href="https://wa.me/919770367903"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#FFF0F5] dark:hover:bg-[#0B0B0B] transition-colors"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full flex items-center justify-center">
              <MessageCircle className="text-white" size={18} />
            </div>
            <span className="text-xs text-[#1A0F14] dark:text-[#FFD700]">WhatsApp</span>
          </a>

          <a
            href="https://www.instagram.com/bangali_flower_decoration_/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#FFF0F5] dark:hover:bg-[#0B0B0B] transition-colors"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center">
              <Instagram className="text-white" size={18} />
            </div>
            <span className="text-xs text-[#1A0F14] dark:text-[#FFD700]">Instagram</span>
          </a>

          <a
            href="https://share.google/bCaXAlQhc3mdR5t3j"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#FFF0F5] dark:hover:bg-[#0B0B0B] transition-colors"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center">
              <MapPin className="text-white" size={18} />
            </div>
            <span className="text-xs text-[#1A0F14] dark:text-[#FFD700]">Location</span>
          </a>
        </div>
      </motion.div>
    </>
  );
}

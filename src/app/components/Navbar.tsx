import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun, Phone, Instagram, MapPin } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-[#0B0B0B]/90 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center">
              <span className="text-white font-serif text-xl">B</span>
            </div>
            <div>
              <h1 className="font-serif text-xl text-[#1A0F14] dark:text-[#FFD700]">
                BANGALI
              </h1>
              <p className="text-xs text-[#8B7A85] dark:text-[#B8A98F]">
                Flower Decoration
              </p>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            <a
              href="#services"
              className="text-[#1A0F14] dark:text-[#FFD700] hover:text-[#FF4FA3] dark:hover:text-[#FF4FA3] transition-colors"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-[#1A0F14] dark:text-[#FFD700] hover:text-[#FF4FA3] dark:hover:text-[#FF4FA3] transition-colors"
            >
              Portfolio
            </a>
            <a
              href="#about"
              className="text-[#1A0F14] dark:text-[#FFD700] hover:text-[#FF4FA3] dark:hover:text-[#FF4FA3] transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-[#1A0F14] dark:text-[#FFD700] hover:text-[#FF4FA3] dark:hover:text-[#FF4FA3] transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-[#FFF0F5] dark:bg-[#1A0F14] text-[#FF4FA3] dark:text-[#FFD700]"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              href="tel:+919770367903"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] text-white rounded-full"
            >
              <Phone size={18} />
              <span>Book Now</span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Instagram, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const heroImages = [
  'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwc3RhZ2UlMjBkZWNvcmF0aW9uJTIwZmxvd2VycyUyMGluZGlhbnxlbnwxfHx8fDE3NzgwNzA5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1747041807213-197ed4037279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjB3ZWRkaW5nJTIwc3RhZ2UlMjBkZWNvcmF0aW9uJTIwZmxvd2VycyUyMGluZGlhbnxlbnwxfHx8fDE3NzgwNzA5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1747040762931-d1c96be72798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjB3ZWRkaW5nJTIwc3RhZ2UlMjBkZWNvcmF0aW9uJTIwZmxvd2VycyUyMGluZGlhbnxlbnwxfHx8fDE3NzgwNzA5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1747041807225-722af454c719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjB3ZWRkaW5nJTIwc3RhZ2UlMjBkZWNvcmF0aW9uJTIwZmxvd2VycyUyMGluZGlhbnxlbnwxfHx8fDE3NzgwNzA5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImages[currentSlide]})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
      >
        <ChevronLeft className="text-white" size={32} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
      >
        <ChevronRight className="text-white" size={32} />
      </button>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight"
            >
              Transforming Weddings into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4FA3] to-[#FFD700]">
                Royal Celebrations
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl text-white/90 mb-4"
            >
              5000+ Beautiful Marriage Decorations | Rewa's Trusted Floral Design Experts
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4 mb-8 text-white/80"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
                <span>25+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#FF4FA3] rounded-full" />
                <span>5000+ Weddings</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] text-white rounded-full font-medium hover:shadow-2xl hover:shadow-[#FF4FA3]/50 transition-all"
              >
                Book Decoration Now
              </a>
              <a
                href="tel:+919770367903"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-medium hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <Phone size={20} />
                Call Lalu Jaiswal
              </a>
              <a
                href="tel:+917489594759"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-medium hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <Phone size={20} />
                Call Karana Jaiswal
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-4 mt-6"
            >
              <a
                href="https://www.instagram.com/bangali_flower_decoration_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/80 hover:text-[#FF4FA3] transition-colors"
              >
                <Instagram size={20} />
                <span>Instagram Portfolio</span>
              </a>
              <a
                href="https://share.google/bCaXAlQhc3mdR5t3j"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/80 hover:text-[#FFD700] transition-colors"
              >
                <MapPin size={20} />
                <span>Get Directions</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-[#FFD700] w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

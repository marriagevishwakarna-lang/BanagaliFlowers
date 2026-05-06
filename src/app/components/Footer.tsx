import { motion } from 'motion/react';
import { Phone, Instagram, MapPin, Heart, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A0F14] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center">
                <span className="text-white font-serif text-xl">B</span>
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#FFD700]">BANGALI</h3>
                <p className="text-sm text-white/70">Flower Decoration</p>
              </div>
            </div>
            <p className="text-white/70 mb-4">
              Transforming celebrations into unforgettable memories with premium floral artistry for 25+ years.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/bangali_flower_decoration_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-[#FF4FA3] hover:to-[#D4AF37] rounded-full flex items-center justify-center transition-all"
              >
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-serif text-lg text-[#FFD700] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-white/70 hover:text-[#FF4FA3] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-white/70 hover:text-[#FF4FA3] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/70 hover:text-[#FF4FA3] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-[#FF4FA3] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-serif text-lg text-[#FFD700] mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-white/70">Wedding Stage Decoration</li>
              <li className="text-white/70">Mandap Decoration</li>
              <li className="text-white/70">Haldi Decoration</li>
              <li className="text-white/70">Mehndi Setup</li>
              <li className="text-white/70">Reception Decoration</li>
              <li className="text-white/70">Birthday & Anniversary</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-serif text-lg text-[#FFD700] mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919770367903"
                  className="flex items-center gap-2 text-white/70 hover:text-[#FF4FA3] transition-colors"
                >
                  <Phone size={16} />
                  <span>Lalu: +91 97703 67903</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+917489594759"
                  className="flex items-center gap-2 text-white/70 hover:text-[#FF4FA3] transition-colors"
                >
                  <Phone size={16} />
                  <span>Karana: +91 74895 94759</span>
                </a>
              </li>
              <li>
                <a
                  href="https://share.google/bCaXAlQhc3mdR5t3j"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-white/70 hover:text-[#FF4FA3] transition-colors"
                >
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  <span className="text-sm">
                    Near Sadhu Shree Garden, Gulab Nagar,<br />
                    Chhatrapati Nagar, Rewa, MP 486003
                  </span>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-white/70 text-sm">
              © {currentYear} BANGALI Flower Decoration. All rights reserved.
            </p>
            <p className="text-white/70 text-sm flex items-center gap-2">
              Serving Rewa with Floral Excellence Since 25+ Years
              <Heart size={16} className="text-[#FF4FA3]" fill="#FF4FA3" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

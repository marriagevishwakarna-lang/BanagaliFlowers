import { motion } from 'motion/react';
import { Award, Heart, Users, Star } from 'lucide-react';

const trustBadges = [
  { icon: Users, number: '5000+', label: 'Weddings Completed', color: '#FF4FA3' },
  { icon: Award, number: '25+', label: 'Years Experience', color: '#FFD700' },
  { icon: Heart, number: '100%', label: 'Client Satisfaction', color: '#FF4FA3' },
  { icon: Star, number: 'Trusted', label: 'in Rewa', color: '#FFD700' },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-[#FFF0F5] dark:bg-[#1A0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A0F14] dark:text-[#FFD700] mb-4">
            Rewa's Trusted Wedding & Event Decoration Experts
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] mx-auto mb-8" />
          <p className="text-lg text-[#8B7A85] dark:text-[#B8A98F] max-w-3xl mx-auto leading-relaxed">
            BANGALI Flower Decoration has been creating unforgettable wedding memories for over 25 years,
            delivering elegant floral artistry and premium event decoration for thousands of happy couples.
            From intimate ceremonies to grand celebrations, we transform your vision into reality with
            meticulous attention to detail and unmatched craftsmanship.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white dark:bg-[#0B0B0B] rounded-2xl p-6 text-center shadow-lg"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${badge.color}20, ${badge.color}10)` }}
              >
                <badge.icon size={32} style={{ color: badge.color }} />
              </div>
              <h3
                className="text-3xl font-serif mb-2"
                style={{ color: badge.color }}
              >
                {badge.number}
              </h3>
              <p className="text-[#8B7A85] dark:text-[#B8A98F]">{badge.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] rounded-3xl p-8 sm:p-12 text-white text-center"
        >
          <h3 className="font-serif text-3xl sm:text-4xl mb-4">
            Your Dream Wedding, Our Decoration
          </h3>
          <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
            Experience the perfect blend of traditional Indian wedding elegance and modern design sophistication.
            Every flower, every drape, every detail is crafted to make your special day truly unforgettable.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-white text-[#FF4FA3] rounded-full font-medium hover:shadow-2xl transition-all"
          >
            Start Planning Your Wedding
          </a>
        </motion.div>
      </div>
    </section>
  );
}

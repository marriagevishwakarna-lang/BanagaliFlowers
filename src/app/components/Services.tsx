import { motion } from 'motion/react';
import { Sparkles, Flower2, Gift, Heart, Crown, Cake, Car, DoorOpen } from 'lucide-react';

const services = [
  {
    icon: Crown,
    title: 'Wedding Stage Decoration',
    description: 'Luxurious stage setups with premium florals and elegant drapes',
    image: 'https://images.unsplash.com/photo-1747041807213-197ed4037279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: Sparkles,
    title: 'Mandap Decoration',
    description: 'Traditional and modern mandap designs with exquisite floral arrangements',
    image: 'https://images.unsplash.com/photo-1774024051976-7b5a15542a05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: Flower2,
    title: 'Haldi Decoration',
    description: 'Vibrant marigold setups with traditional elements and colorful accents',
    image: 'https://images.unsplash.com/photo-1771992228898-79342c9c1c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: Heart,
    title: 'Mehndi Setup',
    description: 'Elegant mehndi ceremony decorations with comfortable seating arrangements',
    image: 'https://images.unsplash.com/photo-1761848456393-b5ef09c01f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: Sparkles,
    title: 'Reception Decoration',
    description: 'Grand reception backdrops with premium lighting and floral designs',
    image: 'https://images.unsplash.com/photo-1763553113332-800519753e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: Cake,
    title: 'Birthday Decor',
    description: 'Customized birthday decorations for all ages and themes',
    image: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: Gift,
    title: 'Anniversary Decor',
    description: 'Romantic anniversary setups with personalized touches',
    image: 'https://images.unsplash.com/photo-1633443682042-17462ad4ad76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
  {
    icon: DoorOpen,
    title: 'Entrance Gate Decoration',
    description: 'Stunning floral entrance gates and welcome arches',
    image: 'https://images.unsplash.com/photo-1747040762931-d1c96be72798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A0F14] dark:text-[#FFD700] mb-4">
            Our Premium Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] mx-auto mb-6" />
          <p className="text-lg text-[#8B7A85] dark:text-[#B8A98F] max-w-2xl mx-auto">
            From weddings to celebrations, we bring your vision to life with exquisite floral artistry
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-[#FFF0F5] dark:bg-[#1A0F14] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                  <service.icon className="text-white" size={24} />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-serif text-[#1A0F14] dark:text-[#FFD700] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#8B7A85] dark:text-[#B8A98F] mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#FF4FA3] dark:text-[#FFD700] font-medium hover:gap-3 transition-all"
                >
                  Get Quote
                  <span>→</span>
                </a>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#FF4FA3] dark:group-hover:border-[#FFD700] rounded-2xl transition-all pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

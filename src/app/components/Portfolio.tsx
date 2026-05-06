import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { X } from 'lucide-react';

const portfolioImages = [
  {
    url: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Wedding',
    title: 'Luxury Wedding Stage',
  },
  {
    url: 'https://images.unsplash.com/photo-1747041807213-197ed4037279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Wedding',
    title: 'Floral Stage Decoration',
  },
  {
    url: 'https://images.unsplash.com/photo-1774024051976-7b5a15542a05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Wedding',
    title: 'Traditional Mandap',
  },
  {
    url: 'https://images.unsplash.com/photo-1771992228898-79342c9c1c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Haldi',
    title: 'Haldi Ceremony Decor',
  },
  {
    url: 'https://images.unsplash.com/photo-1771992227105-66eb3c053593?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Haldi',
    title: 'Marigold Setup',
  },
  {
    url: 'https://images.unsplash.com/photo-1761848456393-b5ef09c01f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Mehndi',
    title: 'Mehndi Celebration',
  },
  {
    url: 'https://images.unsplash.com/photo-1763553113332-800519753e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Reception',
    title: 'Reception Tables',
  },
  {
    url: 'https://images.unsplash.com/photo-1745573674151-c51aa29fc9ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Reception',
    title: 'Royal Reception Stage',
  },
  {
    url: 'https://images.unsplash.com/photo-1747040762931-d1c96be72798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Wedding',
    title: 'Premium Wedding Decor',
  },
  {
    url: 'https://images.unsplash.com/photo-1633443682042-17462ad4ad76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Wedding',
    title: 'Elegant White Setup',
  },
  {
    url: 'https://images.unsplash.com/photo-1745573673333-1ab84d648d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Reception',
    title: 'Grand Reception',
  },
  {
    url: 'https://images.unsplash.com/photo-1747040762362-87f102f13f28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'Wedding',
    title: 'Decorated Backdrop',
  },
];

const categories = ['All', 'Wedding', 'Reception', 'Haldi', 'Mehndi'];

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages =
    selectedCategory === 'All'
      ? portfolioImages
      : portfolioImages.filter((img) => img.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-[#FFF0F5] dark:bg-[#1A0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A0F14] dark:text-[#FFD700] mb-4">
            Our Beautiful Work
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] mx-auto mb-6" />
          <p className="text-lg text-[#8B7A85] dark:text-[#B8A98F] max-w-2xl mx-auto mb-8">
            Explore our portfolio of stunning decorations that have made thousands of celebrations unforgettable
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] text-white shadow-lg'
                    : 'bg-white dark:bg-[#0B0B0B] text-[#1A0F14] dark:text-[#FFD700] hover:shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <Masonry columnsCount={3} gutter="1rem" className="masonry-grid">
          {filteredImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl"
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-serif text-lg mb-1">{image.title}</h3>
                  <p className="text-white/80 text-sm">{image.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </Masonry>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/bangali_flower_decoration_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] text-white rounded-full font-medium hover:shadow-2xl transition-all"
          >
            View More on Instagram
            <span>→</span>
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage}
              alt="Portfolio"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

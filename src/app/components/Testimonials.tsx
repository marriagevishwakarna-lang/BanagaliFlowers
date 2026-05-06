import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const testimonials = [
  {
    name: 'Priya & Rahul Sharma',
    event: 'Wedding Decoration',
    rating: 5,
    text: 'BANGALI Flower Decoration made our wedding absolutely magical! The stage setup was beyond our expectations. Every detail was perfect, from the floral arrangements to the lighting. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1633443682042-17462ad4ad76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
  },
  {
    name: 'Anjali Verma',
    event: 'Haldi Ceremony',
    rating: 5,
    text: 'The haldi decoration was vibrant and beautiful! Lalu ji and his team are true professionals. They understood exactly what we wanted and delivered perfectly. Thank you for making our function so memorable!',
    image: 'https://images.unsplash.com/photo-1771992228898-79342c9c1c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
  },
  {
    name: 'Vikram & Neha Patel',
    event: 'Reception Decoration',
    rating: 5,
    text: 'Outstanding service! 25 years of experience really shows. The reception stage was a masterpiece. All our guests were amazed. Worth every penny. Will definitely recommend to everyone!',
    image: 'https://images.unsplash.com/photo-1745573674151-c51aa29fc9ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
  },
  {
    name: 'Sunita Jain',
    event: 'Mehndi Setup',
    rating: 5,
    text: 'Beautiful mehndi decoration with comfortable seating. The team was punctual, professional, and very accommodating. They worked with our budget and still created something spectacular!',
    image: 'https://images.unsplash.com/photo-1761848456393-b5ef09c01f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
  },
  {
    name: 'Rajesh Tiwari',
    event: 'Anniversary Celebration',
    rating: 5,
    text: 'Celebrated our 25th anniversary with BANGALI decorations. The setup was elegant and romantic. Karana ji personally supervised everything. Truly the best in Rewa!',
    image: 'https://images.unsplash.com/photo-1633443682042-17462ad4ad76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
  },
];

export function Testimonials() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="py-20 bg-white dark:bg-[#0B0B0B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A0F14] dark:text-[#FFD700] mb-4">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] mx-auto mb-6" />
          <p className="text-lg text-[#8B7A85] dark:text-[#B8A98F] max-w-2xl mx-auto">
            Hear from the thousands of happy couples who trusted us with their special moments
          </p>
        </motion.div>

        <Slider {...settings} className="testimonial-slider">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="px-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#FFF0F5] dark:bg-[#1A0F14] rounded-2xl p-8 h-full relative"
              >
                <Quote className="absolute top-6 right-6 text-[#FF4FA3]/20 dark:text-[#FFD700]/20" size={48} />

                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-[#1A0F14] dark:text-[#FFD700]">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-[#8B7A85] dark:text-[#B8A98F]">
                      {testimonial.event}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="#FFD700" className="text-[#FFD700]" />
                  ))}
                </div>

                <p className="text-[#8B7A85] dark:text-[#B8A98F] leading-relaxed">
                  "{testimonial.text}"
                </p>
              </motion.div>
            </div>
          ))}
        </Slider>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-block bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] rounded-2xl p-8 text-white">
            <h3 className="font-serif text-2xl mb-2">Join 5000+ Happy Couples</h3>
            <p className="text-white/90">
              Experience the same premium service and attention to detail
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

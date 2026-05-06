import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, Instagram } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: '',
    eventDate: '',
    venue: '',
    budget: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hi! I'm interested in decoration services.

Name: ${formData.name}
Phone: ${formData.phone}
Event Type: ${formData.eventType}
Event Date: ${formData.eventDate}
Venue: ${formData.venue}
Budget: ${formData.budget}
Message: ${formData.message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/919770367903?text=${encodedMessage}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-[#FFF0F5] dark:bg-[#1A0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A0F14] dark:text-[#FFD700] mb-4">
            Book Your Decoration
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] mx-auto mb-6" />
          <p className="text-lg text-[#8B7A85] dark:text-[#B8A98F] max-w-2xl mx-auto">
            Get in touch with us for a free consultation and let's create something beautiful together
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-2xl text-[#1A0F14] dark:text-[#FFD700] mb-6">
              Contact Information
            </h3>

            <div className="space-y-6 mb-8">
              <motion.a
                href="tel:+919770367903"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 bg-white dark:bg-[#0B0B0B] rounded-xl hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <p className="font-medium text-[#1A0F14] dark:text-[#FFD700]">Lalu Jaiswal</p>
                  <p className="text-[#8B7A85] dark:text-[#B8A98F]">+91 97703 67903</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+917489594759"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 bg-white dark:bg-[#0B0B0B] rounded-xl hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <p className="font-medium text-[#1A0F14] dark:text-[#FFD700]">Karana Jaiswal</p>
                  <p className="text-[#8B7A85] dark:text-[#B8A98F]">+91 74895 94759</p>
                </div>
              </motion.a>

              <motion.a
                href="https://share.google/bCaXAlQhc3mdR5t3j"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 bg-white dark:bg-[#0B0B0B] rounded-xl hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <p className="font-medium text-[#1A0F14] dark:text-[#FFD700]">Visit Us</p>
                  <p className="text-[#8B7A85] dark:text-[#B8A98F]">
                    Near Sadhu Shree Garden, Gulab Nagar,<br />
                    Chhatrapati Nagar, Rewa, MP 486003
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="https://www.instagram.com/bangali_flower_decoration_/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 bg-white dark:bg-[#0B0B0B] rounded-xl hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <Instagram className="text-white" size={20} />
                </div>
                <div>
                  <p className="font-medium text-[#1A0F14] dark:text-[#FFD700]">Follow Us</p>
                  <p className="text-[#8B7A85] dark:text-[#B8A98F]">@bangali_flower_decoration_</p>
                </div>
              </motion.a>

              <div className="flex items-start gap-4 p-4 bg-white dark:bg-[#0B0B0B] rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF4FA3] to-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="text-white" size={20} />
                </div>
                <div>
                  <p className="font-medium text-[#1A0F14] dark:text-[#FFD700]">Business Hours</p>
                  <p className="text-[#8B7A85] dark:text-[#B8A98F]">
                    Mon - Sun: 9:00 AM - 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0B0B0B] rounded-2xl p-8 shadow-xl">
              <h3 className="font-serif text-2xl text-[#1A0F14] dark:text-[#FFD700] mb-6">
                Get Free Consultation
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Event Type *
                  </label>
                  <select
                    name="eventType"
                    required
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Reception">Reception</option>
                    <option value="Haldi">Haldi</option>
                    <option value="Mehndi">Mehndi</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                  />
                </div>

                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Venue Location
                  </label>
                  <input
                    type="text"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                    placeholder="Event venue address"
                  />
                </div>

                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                  >
                    <option value="">Select budget</option>
                    <option value="Under 50k">Under ₹50,000</option>
                    <option value="50k-1L">₹50,000 - ₹1,00,000</option>
                    <option value="1L-2L">₹1,00,000 - ₹2,00,000</option>
                    <option value="2L+">₹2,00,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1A0F14] dark:text-[#FFD700] mb-2">
                    Additional Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-[#FFF0F5] dark:bg-[#1A0F14] border border-[#FF4FA3]/20 dark:border-[#FFD700]/20 rounded-lg text-[#1A0F14] dark:text-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FF4FA3] dark:focus:ring-[#FFD700]"
                    placeholder="Tell us about your vision..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#FF4FA3] to-[#D4AF37] text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:shadow-2xl transition-all"
                >
                  <Send size={20} />
                  Send via WhatsApp
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3641.234!2d81.3!3d24.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDMwJzAwLjAiTiA4McKwMTgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '1rem' }}
            allowFullScreen
            loading="lazy"
            className="shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}

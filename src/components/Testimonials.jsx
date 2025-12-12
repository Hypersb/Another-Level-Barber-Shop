import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Michael R.",
    service: "Premium Fade",
    rating: 5,
    text: "Best fade I've ever gotten! The barber really knows his craft. Attention to detail is incredible and I always leave feeling fresh.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    barber: "Professional Service"
  },
  {
    id: 2,
    name: "David T.",
    service: "Full Service",
    rating: 5,
    text: "Outstanding experience every time. The atmosphere is welcoming and the quality is consistent. Worth every penny!",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    barber: "Top Quality"
  },
  {
    id: 3,
    name: "James W.",
    service: "Hair Design",
    rating: 5,
    text: "These guys are true artists. They really understand different hair types and styles. Always leave satisfied.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    barber: "Expert Cuts"
  },
  {
    id: 4,
    name: "Ryan P.",
    service: "Modern Style",
    rating: 5,
    text: "Professional, clean, and skilled. The online booking makes it easy to schedule. Highly recommend this place!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    barber: "Modern Style"
  },
  {
    id: 5,
    name: "Marcus B.",
    service: "Classic Cut",
    rating: 5,
    text: "Been coming here for years. Consistent quality, great service, and fair prices. Best barbershop in town!",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    barber: "Regular Customer"
  },
  {
    id: 6,
    name: "Kevin Lee",
    service: "Beard Trim",
    rating: 5,
    text: "The beard trim was perfect. They really take their time to get everything just right.",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop",
    barber: "Diego Martinez"
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-barber-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card p-6 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-12 h-12 text-barber-gold" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-barber-gold fill-current"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 mb-6 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-barber-gold/50"
                />
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">
                    {testimonial.service} • {testimonial.barber}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '4.9/5', label: 'Average Rating' },
            { value: '1,324', label: 'Total Reviews' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '10K+', label: 'Happy Customers' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-barber-gold mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

import { motion } from 'framer-motion';
import { Star, Award, Clock, DollarSign } from 'lucide-react';

const BarberCard = ({ barber, onSelect, selectable = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      onClick={() => selectable && onSelect && onSelect(barber)}
      className={`card group ${selectable ? 'cursor-pointer' : ''} overflow-hidden`}
    >
      {/* Image */}
      <div className="relative h-64 -mx-6 -mt-6 mb-6 overflow-hidden">
        <img
          src={barber.image}
          alt={barber.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-barber-black via-barber-black/50 to-transparent" />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-barber-black/80 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center space-x-1">
          <Star className="w-4 h-4 text-barber-gold fill-current" />
          <span className="text-white font-semibold">{barber.rating}</span>
          <span className="text-gray-400 text-sm">({barber.reviews})</span>
        </div>

        {/* Name Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-display font-bold text-white mb-1">
            {barber.name}
          </h3>
          <p className="text-barber-gold font-medium">{barber.specialty}</p>
        </div>
      </div>

      {/* Bio */}
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {barber.bio}
      </p>

      {/* Experience & Certifications */}
      <div className="flex items-center space-x-4 mb-4 text-sm">
        <div className="flex items-center space-x-1 text-gray-400">
          <Award className="w-4 h-4 text-barber-gold" />
          <span>{barber.experience}</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-400">
          <Clock className="w-4 h-4 text-barber-gold" />
          <span>{barber.reviews} clients</span>
        </div>
      </div>

      {/* Certifications */}
      <div className="flex flex-wrap gap-2 mb-4">
        {barber.certifications.map((cert, index) => (
          <span
            key={index}
            className="text-xs bg-barber-gold/10 text-barber-gold px-3 py-1 rounded-full border border-barber-gold/30"
          >
            {cert}
          </span>
        ))}
      </div>

      {/* Pricing */}
      <div className="border-t border-gray-700/50 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Starting from</span>
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-barber-gold" />
            <span className="text-2xl font-bold text-barber-gold">
              {barber.prices.basic}
            </span>
          </div>
        </div>
      </div>

      {/* Select Button (if selectable) */}
      {selectable && (
        <button className="w-full mt-4 btn-primary">
          Select Barber
        </button>
      )}
    </motion.div>
  );
};

export default BarberCard;

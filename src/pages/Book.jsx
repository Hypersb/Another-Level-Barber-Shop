import { motion } from 'framer-motion';
import BookingForm from '../components/BookingForm';
import { Scissors } from 'lucide-react';

const Book = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-barber-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-barber-gold/10 border border-barber-gold/30 rounded-full px-6 py-2 mb-6">
            <Scissors className="w-4 h-4 text-barber-gold" />
            <span className="text-barber-gold font-medium">Easy Online Booking</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Book Your <span className="text-gradient">Appointment</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Select your preferred barber, service, and time slot in just a few clicks
          </p>
        </motion.div>

        {/* Booking Form */}
        <BookingForm />
      </div>
    </div>
  );
};

export default Book;

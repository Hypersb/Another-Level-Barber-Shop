import { motion } from 'framer-motion';
import BarberCard from '../components/BarberCard';
import { barbers } from '../data/barbers';
import { Users, Award, Star } from 'lucide-react';

const Barbers = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-barber-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-barber-gold/10 border border-barber-gold/30 rounded-full px-6 py-2 mb-6">
            <Users className="w-4 h-4 text-barber-gold" />
            <span className="text-barber-gold font-medium">Meet the Team</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Our Master <span className="text-gradient">Barbers</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Each of our barbers brings unique expertise and years of experience to deliver
            exceptional results every time
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {[
            { icon: Award, value: '50+', label: 'Years Combined Experience' },
            { icon: Star, value: '4.9', label: 'Average Rating' },
            { icon: Users, value: '10,000+', label: 'Satisfied Clients' }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="glass-card p-6 text-center">
                <Icon className="w-10 h-10 text-barber-gold mx-auto mb-3" />
                <h3 className="text-4xl font-display font-bold text-white mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {barbers.map((barber, index) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <BarberCard barber={barber} />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="card">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Why Choose Our Barbers?
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-2">
                <span className="text-barber-gold mt-1">✓</span>
                <span>Licensed and certified professionals</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-barber-gold mt-1">✓</span>
                <span>Continuous training in latest techniques</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-barber-gold mt-1">✓</span>
                <span>Specialized in diverse hair types and styles</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-barber-gold mt-1">✓</span>
                <span>Personalized consultations for every client</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-barber-gold mt-1">✓</span>
                <span>Commitment to hygiene and safety</span>
              </li>
            </ul>
          </div>

          <div className="card bg-gradient-to-br from-barber-gold/10 to-barber-darkgold/10 border-barber-gold/30">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Book with Confidence
            </h3>
            <p className="text-gray-300 mb-4">
              Not sure which barber to choose? Don't worry! Each of our professionals
              can deliver exceptional results. You can also request a specific barber
              when booking your appointment.
            </p>
            <p className="text-gray-400 text-sm">
              <strong className="text-barber-gold">Pro Tip:</strong> Check out each barber's
              specialty to find the perfect match for your desired style.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Barbers;

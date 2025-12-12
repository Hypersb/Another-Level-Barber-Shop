import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Calendar } from 'lucide-react';

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* Our Story Section */}
      <section className="section-padding bg-gradient-to-b from-gray-900 to-barber-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Our <span className="text-gradient">Story</span>
            </h2>
            <div className="w-20 h-1 bg-barber-gold mx-auto mb-8"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="card text-center space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-barber-gold font-semibold">June 14, 2014</span> – it all began. 
                Another Level Barbershop brought Salt Lake City's barber scene something it's never seen before: 
                a barbershop with <span className="text-white font-semibold">"flavor"</span>.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                From its artistic vibe and eclectic ambiance, the level of artistic barbering skills is next level. 
                It's a place where everything is done right, and every haircut and service is on Another Level.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                This shop has been a part of Utah's growth in diversity, bringing neighborhoods together by providing 
                a great place where everybody can come to get a great haircut and socialize with others in a joyful 
                atmosphere full of laughter, music, and buzzing hair clippers.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                From <span className="text-white font-semibold">fades to tapers, comb-overs, braids, twists, beards</span> – 
                we specialize in it all. Besides, how can you call yourself a barbershop if you can't do it all?
              </p>
              
              <p className="text-xl text-white font-semibold mt-8">
                When in the Salt Lake area, be sure to stop by and let us get you right.
              </p>
              
              <p className="text-2xl font-display font-bold text-gradient">
                We do nothing basic – it's all on Another Level.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Services />
      <Testimonials />
      
      {/* Location & Hours Section */}
      <section className="section-padding bg-gradient-to-b from-barber-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map/Location */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                Visit Our <span className="text-gradient">Shop</span>
              </h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-barber-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Salt Lake City Location</p>
                    <p className="text-gray-400">631 W. North Temple #600<br />Salt Lake City, Utah 84116</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-6 h-6 text-barber-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Phone</p>
                    <p className="text-gray-400">(801) 555-CUTS</p>
                  </div>
                </div>
              </div>
              <div className="aspect-video bg-gray-800/50 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.234!2d-111.912345!3d40.773456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s631+W+North+Temple+Salt+Lake+City+UT!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Shop Location"
                />
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="w-8 h-8 text-barber-gold" />
                <h3 className="text-2xl font-display font-bold text-white">
                  Opening Hours
                </h3>
              </div>
              <div className="space-y-4 mb-8">
                {[
                  { day: 'Monday - Friday', hours: '9:00 AM - 8:00 PM' },
                  { day: 'Saturday', hours: '8:00 AM - 7:00 PM' },
                  { day: 'Sunday', hours: '10:00 AM - 5:00 PM' },
                ].map((schedule) => (
                  <div
                    key={schedule.day}
                    className="flex items-center justify-between py-3 border-b border-gray-700/50 last:border-0"
                  >
                    <span className="text-gray-300 font-medium">{schedule.day}</span>
                    <span className="text-barber-gold font-semibold">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-barber-gold/10 border border-barber-gold/30 rounded-lg p-6 mb-6">
                <h4 className="text-barber-gold font-bold mb-2">Walk-ins Welcome!</h4>
                <p className="text-gray-300 text-sm">
                  While we recommend booking online for guaranteed service, we always welcome walk-in customers.
                </p>
              </div>

              <Link to="/book" className="w-full btn-primary flex items-center justify-center">
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Appointment
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { User, Mail, Phone, MessageSquare, Clock, DollarSign, Calendar as CalendarIcon, Check } from 'lucide-react';
import Calendar from './Calendar';
import BarberCard from './BarberCard';
import { barbers } from '../data/barbers';
import { services } from '../data/services';

const TimeSlot = ({ time, selected, onSelect, available = true }) => (
  <motion.button
    whileHover={available ? { scale: 1.05 } : {}}
    whileTap={available ? { scale: 0.95 } : {}}
    onClick={() => available && onSelect(time)}
    disabled={!available}
    className={`
      p-3 rounded-lg text-center font-medium transition-all duration-300
      ${available ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}
      ${selected ? 'bg-barber-gold text-barber-black shadow-gold' : 'bg-gray-800/50 hover:bg-gray-700/50 text-gray-300'}
    `}
  >
    {time}
  </motion.button>
);

const BookingForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    barber: null,
    service: null,
    date: null,
    time: null,
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [bookingComplete, setBookingComplete] = useState(false);

  // Generate time slots based on barber's working hours
  const generateTimeSlots = () => {
    if (!formData.barber || !formData.date) return [];
    
    const dayName = format(formData.date, 'EEEE').toLowerCase();
    const workingHours = formData.barber.workingHours[dayName];
    
    if (!workingHours || workingHours.closed) return [];
    
    const slots = [];
    const [startHour] = workingHours.start.split(':');
    const [endHour] = workingHours.end.split(':');
    
    for (let hour = parseInt(startHour); hour < parseInt(endHour); hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to backend
    console.log('Booking submitted:', formData);
    setBookingComplete(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setBookingComplete(false);
      setStep(1);
      setFormData({
        barber: null,
        service: null,
        date: null,
        time: null,
        name: '',
        email: '',
        phone: '',
        notes: ''
      });
    }, 3000);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.barber !== null;
      case 2: return formData.service !== null;
      case 3: return formData.date !== null && formData.time !== null;
      case 4: return formData.name && formData.email && formData.phone;
      default: return false;
    }
  };

  if (bookingComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Check className="w-12 h-12 text-green-500" />
        </motion.div>
        <h2 className="text-4xl font-display font-bold text-white mb-4">
          Booking Confirmed!
        </h2>
        <p className="text-xl text-gray-400">
          We've sent a confirmation to {formData.email}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          {['Select Barber', 'Choose Service', 'Pick Date & Time', 'Your Info'].map((label, index) => (
            <div key={label} className="flex items-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300
                ${step > index + 1 ? 'bg-green-500 text-white' : step === index + 1 ? 'bg-barber-gold text-barber-black' : 'bg-gray-800 text-gray-400'}
              `}>
                {step > index + 1 ? <Check className="w-5 h-5" /> : index + 1}
              </div>
              {index < 3 && (
                <div className={`
                  h-1 w-20 md:w-32 mx-2 transition-all duration-300
                  ${step > index + 1 ? 'bg-green-500' : 'bg-gray-800'}
                `} />
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm text-gray-400">
          {['Select Barber', 'Choose Service', 'Pick Date & Time', 'Your Info'].map((label) => (
            <span key={label} className="hidden md:block">{label}</span>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Select Barber */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
              Choose Your <span className="text-gradient">Barber</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {barbers.map((barber) => (
                <div
                  key={barber.id}
                  onClick={() => setFormData({ ...formData, barber })}
                  className={`cursor-pointer ${formData.barber?.id === barber.id ? 'ring-2 ring-barber-gold rounded-xl' : ''}`}
                >
                  <BarberCard barber={barber} />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Service */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
              Select Your <span className="text-gradient">Service</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <motion.button
                  key={service.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setFormData({ ...formData, service })}
                  className={`
                    card text-left transition-all duration-300
                    ${formData.service?.id === service.id ? 'ring-2 ring-barber-gold bg-barber-gold/10' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-3xl">{service.icon}</div>
                    {service.popular && (
                      <span className="text-xs bg-barber-gold/20 text-barber-gold px-2 py-1 rounded-full">
                        Popular
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{service.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-700/50">
                    <div className="flex items-center space-x-1 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4 text-barber-gold" />
                      <span className="text-lg font-bold text-barber-gold">${service.price}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Select Date & Time */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
              Pick Your <span className="text-gradient">Date & Time</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Calendar
                selectedDate={formData.date}
                onSelectDate={(date) => setFormData({ ...formData, date, time: null })}
                barber={formData.barber}
              />
              
              {formData.date && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card"
                >
                  <h3 className="text-xl font-display font-bold text-white mb-4">
                    Available Time Slots
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {format(formData.date, 'EEEE, MMMM d, yyyy')}
                  </p>
                  {timeSlots.length > 0 ? (
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((time) => (
                        <TimeSlot
                          key={time}
                          time={time}
                          selected={formData.time === time}
                          onSelect={(time) => setFormData({ ...formData, time })}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400 text-center py-8">
                      No available time slots for this date
                    </p>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Step 4: Personal Information */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
              Your <span className="text-gradient">Information</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Form */}
              <form onSubmit={handleSubmit} className="card">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-barber-gold transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-barber-gold transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-barber-gold transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Special Requests (Optional)
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-barber-gold transition-colors resize-none"
                        rows="4"
                        placeholder="Any specific requirements or preferences..."
                      />
                    </div>
                  </div>
                </div>
              </form>

              {/* Booking Summary */}
              <div className="card">
                <h3 className="text-xl font-display font-bold text-white mb-6">
                  Booking Summary
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 pb-4 border-b border-gray-700/50">
                    <User className="w-5 h-5 text-barber-gold mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400">Barber</p>
                      <p className="text-white font-semibold">{formData.barber?.name}</p>
                      <p className="text-sm text-barber-gold">{formData.barber?.specialty}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 pb-4 border-b border-gray-700/50">
                    <Clock className="w-5 h-5 text-barber-gold mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400">Service</p>
                      <p className="text-white font-semibold">{formData.service?.name}</p>
                      <p className="text-sm text-gray-400">{formData.service?.duration} minutes</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 pb-4 border-b border-gray-700/50">
                    <CalendarIcon className="w-5 h-5 text-barber-gold mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400">Date & Time</p>
                      <p className="text-white font-semibold">
                        {formData.date && format(formData.date, 'MMMM d, yyyy')}
                      </p>
                      <p className="text-sm text-barber-gold">{formData.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <span className="text-gray-400">Total Price</span>
                    <span className="text-3xl font-bold text-barber-gold">
                      ${formData.service?.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
            step === 1
              ? 'opacity-40 cursor-not-allowed bg-gray-800'
              : 'bg-gray-800/50 hover:bg-gray-700/50 text-white'
          }`}
        >
          Back
        </button>

        {step < 4 ? (
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
              canProceed()
                ? 'btn-primary'
                : 'opacity-40 cursor-not-allowed bg-gray-800'
            }`}
          >
            Continue
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!canProceed()}
            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
              canProceed()
                ? 'btn-primary'
                : 'opacity-40 cursor-not-allowed bg-gray-800'
            }`}
          >
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingForm;

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, MapPin, XCircle, Edit } from 'lucide-react';
import { format } from 'date-fns';

const mockUserAppointments = [
  {
    id: 1,
    barber: "Marcus 'The Artist' Johnson",
    barberImage: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=100&h=100&fit=crop",
    service: 'Premium Fade',
    date: new Date(2024, 11, 15, 10, 0),
    price: 55,
    status: 'upcoming',
    location: '123 Main Street, Downtown'
  },
  {
    id: 2,
    barber: "Diego 'Razor' Martinez",
    barberImage: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=100&h=100&fit=crop",
    service: 'Hot Towel Shave',
    date: new Date(2024, 10, 28, 14, 30),
    price: 45,
    status: 'completed',
    location: '123 Main Street, Downtown'
  },
];

const CustomerPortal = () => {
  const [appointments, setAppointments] = useState(mockUserAppointments);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '(555) 123-4567',
    preferences: 'Low fade, clean lineup'
  });

  const handleCancelAppointment = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      setAppointments(appointments.filter(apt => apt.id !== id));
    }
  };

  const upcomingAppointments = appointments.filter(apt => apt.status === 'upcoming');
  const pastAppointments = appointments.filter(apt => apt.status === 'completed');

  return (
    <div className="space-y-8">
      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-barber-gold to-barber-darkgold flex items-center justify-center">
              <User className="w-10 h-10 text-barber-black" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-1">
                {profile.name}
              </h2>
              <p className="text-gray-400">{profile.email}</p>
              <p className="text-gray-400">{profile.phone}</p>
            </div>
          </div>
          <button className="btn-secondary py-2 px-4 flex items-center space-x-2">
            <Edit className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>
        
        {profile.preferences && (
          <div className="bg-barber-gold/10 border border-barber-gold/30 rounded-lg p-4">
            <h3 className="text-barber-gold font-semibold mb-2">Your Preferences</h3>
            <p className="text-gray-300 text-sm">{profile.preferences}</p>
          </div>
        )}
      </motion.div>

      {/* Upcoming Appointments */}
      <div className="card">
        <h2 className="text-2xl font-display font-bold text-white mb-6">
          Upcoming Appointments
        </h2>
        {upcomingAppointments.length > 0 ? (
          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                  <div className="flex items-start space-x-4">
                    <img
                      src={appointment.barberImage}
                      alt={appointment.barber}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">
                        {appointment.service}
                      </h3>
                      <p className="text-gray-400 mb-2">with {appointment.barber}</p>
                      <div className="space-y-1 text-sm text-gray-400">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-barber-gold" />
                          <span>{format(appointment.date, 'EEEE, MMMM d, yyyy')}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-barber-gold" />
                          <span>{format(appointment.date, 'h:mm a')}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-barber-gold" />
                          <span>{appointment.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <div className="text-right lg:mr-4">
                      <p className="text-3xl font-bold text-barber-gold">
                        ${appointment.price}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="btn-secondary py-2 px-4 text-sm">
                        Reschedule
                      </button>
                      <button
                        onClick={() => handleCancelAppointment(appointment.id)}
                        className="py-2 px-4 bg-red-500/20 text-red-500 hover:bg-red-500/30 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 mb-4">No upcoming appointments</p>
            <a href="/book" className="btn-primary inline-block">
              Book an Appointment
            </a>
          </div>
        )}
      </div>

      {/* Past Appointments */}
      <div className="card">
        <h2 className="text-2xl font-display font-bold text-white mb-6">
          Appointment History
        </h2>
        {pastAppointments.length > 0 ? (
          <div className="space-y-4">
            {pastAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="glass-card p-4 flex items-center justify-between opacity-75"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={appointment.barberImage}
                    alt={appointment.barber}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-white font-medium">{appointment.service}</p>
                    <p className="text-sm text-gray-400">
                      {format(appointment.date, 'MMM d, yyyy')} • {appointment.barber}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-barber-gold font-semibold">${appointment.price}</p>
                  <button className="text-xs text-gray-400 hover:text-barber-gold transition-colors mt-1">
                    Leave Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-8">No past appointments</p>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <p className="text-gray-400 mb-2">Total Visits</p>
          <p className="text-4xl font-bold text-white">
            {appointments.filter(a => a.status === 'completed').length}
          </p>
        </div>
        <div className="card text-center">
          <p className="text-gray-400 mb-2">Total Spent</p>
          <p className="text-4xl font-bold text-barber-gold">
            ${appointments.filter(a => a.status === 'completed').reduce((sum, a) => sum + a.price, 0)}
          </p>
        </div>
        <div className="card text-center">
          <p className="text-gray-400 mb-2">Member Since</p>
          <p className="text-xl font-bold text-white">Jan 2024</p>
        </div>
      </div>
    </div>
  );
};

export default CustomerPortal;

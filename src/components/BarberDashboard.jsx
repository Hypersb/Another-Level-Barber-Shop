import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle, XCircle, DollarSign, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const mockAppointments = [
  {
    id: 1,
    clientName: 'Michael Rodriguez',
    service: 'Premium Fade',
    time: '10:00 AM',
    date: new Date(),
    status: 'pending',
    price: 55,
    notes: 'Low fade, lineup'
  },
  {
    id: 2,
    clientName: 'David Thompson',
    service: 'Haircut + Beard',
    time: '11:30 AM',
    date: new Date(),
    status: 'confirmed',
    price: 60,
    notes: 'Regular customer'
  },
  {
    id: 3,
    clientName: 'James Wilson',
    service: 'Hair Design',
    time: '2:00 PM',
    date: new Date(),
    status: 'confirmed',
    price: 75,
    notes: 'Wave pattern'
  },
];

const BarberDashboard = () => {
  const [appointments, setAppointments] = useState(mockAppointments);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleStatusChange = (id, newStatus) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: newStatus } : apt
    ));
  };

  const stats = {
    today: appointments.length,
    completed: appointments.filter(a => a.status === 'completed').length,
    earnings: appointments.reduce((sum, a) => sum + a.price, 0),
    rating: 4.9
  };

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Today's Appointments", value: stats.today, icon: Calendar, color: 'blue' },
          { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'green' },
          { label: "Today's Earnings", value: `$${stats.earnings}`, icon: DollarSign, color: 'gold' },
          { label: 'Rating', value: stats.rating, icon: TrendingUp, color: 'purple' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-500/10`}>
                  <Icon className={`w-6 h-6 text-barber-gold`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Appointments List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-display font-bold text-white">
            Today's Schedule
          </h2>
          <span className="text-gray-400">
            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </span>
        </div>

        <div className="space-y-4">
          {appointments.length > 0 ? (
            appointments.map((appointment) => (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-lg bg-barber-gold/10">
                      <User className="w-6 h-6 text-barber-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {appointment.clientName}
                      </h3>
                      <p className="text-gray-400 text-sm mb-2">{appointment.service}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span className="text-barber-gold font-semibold">
                            ${appointment.price}
                          </span>
                        </div>
                      </div>
                      {appointment.notes && (
                        <p className="text-sm text-gray-500 mt-2 italic">
                          Note: {appointment.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <span className={`
                      px-4 py-2 rounded-lg text-sm font-medium text-center
                      ${appointment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : ''}
                      ${appointment.status === 'confirmed' ? 'bg-green-500/20 text-green-500' : ''}
                      ${appointment.status === 'completed' ? 'bg-blue-500/20 text-blue-500' : ''}
                    `}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                    
                    {appointment.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleStatusChange(appointment.id, 'confirmed')}
                          className="px-4 py-2 bg-green-500/20 text-green-500 hover:bg-green-500/30 rounded-lg text-sm font-medium transition-colors"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                          className="px-4 py-2 bg-red-500/20 text-red-500 hover:bg-red-500/30 rounded-lg text-sm font-medium transition-colors"
                        >
                          Decline
                        </button>
                      </>
                    )}
                    
                    {appointment.status === 'confirmed' && (
                      <button
                        onClick={() => handleStatusChange(appointment.id, 'completed')}
                        className="px-4 py-2 bg-barber-gold text-barber-black hover:bg-barber-darkgold rounded-lg text-sm font-medium transition-colors"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No appointments scheduled for today</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="card hover:bg-white/5 transition-colors text-left">
          <h3 className="text-lg font-bold text-white mb-2">Set Availability</h3>
          <p className="text-sm text-gray-400">Manage your working hours and breaks</p>
        </button>
        <button className="card hover:bg-white/5 transition-colors text-left">
          <h3 className="text-lg font-bold text-white mb-2">Block Time Off</h3>
          <p className="text-sm text-gray-400">Schedule vacation or personal time</p>
        </button>
        <button className="card hover:bg-white/5 transition-colors text-left">
          <h3 className="text-lg font-bold text-white mb-2">View Analytics</h3>
          <p className="text-sm text-gray-400">Check your performance metrics</p>
        </button>
      </div>
    </div>
  );
};

export default BarberDashboard;

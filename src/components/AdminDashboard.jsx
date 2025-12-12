import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, Calendar, TrendingUp, Plus, Edit, Trash2 } from 'lucide-react';
import { barbers } from '../data/barbers';
import { services } from '../data/services';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = {
    totalRevenue: 24500,
    appointments: 342,
    customers: 287,
    growth: 12.5
  };

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'gold' },
          { label: 'Appointments', value: stats.appointments, icon: Calendar, color: 'blue' },
          { label: 'Customers', value: stats.customers, icon: Users, color: 'green' },
          { label: 'Growth', value: `+${stats.growth}%`, icon: TrendingUp, color: 'purple' },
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
                <div className="p-3 rounded-lg bg-barber-gold/10">
                  <Icon className="w-6 h-6 text-barber-gold" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-800 pb-4">
        {['overview', 'barbers', 'services', 'customers'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === tab
                ? 'bg-barber-gold text-barber-black'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-display font-bold text-white mb-6">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: 'New booking', client: 'John Doe', time: '5 min ago' },
                { action: 'Payment received', client: 'Mike Smith', time: '12 min ago' },
                { action: 'Appointment cancelled', client: 'David Lee', time: '1 hour ago' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
                  <div>
                    <p className="text-white font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-400">{activity.client}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-display font-bold text-white mb-6">
              Top Performing Barbers
            </h3>
            <div className="space-y-4">
              {barbers.slice(0, 3).map((barber, index) => (
                <div key={barber.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-barber-gold">#{index + 1}</span>
                    <div>
                      <p className="text-white font-medium">{barber.name}</p>
                      <p className="text-sm text-gray-400">{barber.reviews} clients</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${(Math.random() * 5000 + 2000).toFixed(0)}</p>
                    <p className="text-xs text-gray-400">this month</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'barbers' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-bold text-white">
              Manage Barbers
            </h3>
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Barber</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Name</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Specialty</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Rating</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Clients</th>
                  <th className="text-right py-4 px-4 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {barbers.map((barber) => (
                  <tr key={barber.id} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={barber.image}
                          alt={barber.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <span className="text-white font-medium">{barber.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{barber.specialty}</td>
                    <td className="py-4 px-4">
                      <span className="text-barber-gold font-semibold">{barber.rating}</span>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{barber.reviews}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                          <Edit className="w-4 h-4 text-gray-400" />
                        </button>
                        <button className="p-2 hover:bg-red-500/20 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'services' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-bold text-white">
              Manage Services
            </h3>
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Service</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <div key={service.id} className="glass-card p-4 hover:bg-white/5 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-2xl">{service.icon}</div>
                  <div className="flex items-center space-x-2">
                    <button className="p-1.5 hover:bg-gray-800 rounded transition-colors">
                      <Edit className="w-4 h-4 text-gray-400" />
                    </button>
                    <button className="p-1.5 hover:bg-red-500/20 rounded transition-colors">
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
                <h4 className="text-white font-bold mb-1">{service.name}</h4>
                <p className="text-xs text-gray-400 mb-3">{service.duration} min</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-barber-gold">${service.price}</span>
                  {service.popular && (
                    <span className="text-xs bg-barber-gold/20 text-barber-gold px-2 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="card">
          <h3 className="text-xl font-display font-bold text-white mb-6">
            Customer Management
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Michael Rodriguez', email: 'michael@example.com', visits: 15, spent: 825 },
              { name: 'David Thompson', email: 'david@example.com', visits: 12, spent: 720 },
              { name: 'James Wilson', email: 'james@example.com', visits: 20, spent: 1200 },
            ].map((customer, index) => (
              <div key={index} className="glass-card p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-barber-gold/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-barber-gold" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{customer.name}</p>
                    <p className="text-sm text-gray-400">{customer.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div>
                    <p className="text-sm text-gray-400">Visits</p>
                    <p className="text-white font-bold">{customer.visits}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Total Spent</p>
                    <p className="text-barber-gold font-bold">${customer.spent}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

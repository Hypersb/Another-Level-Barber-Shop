import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Scissors, Shield, Calendar } from 'lucide-react';
import CustomerPortal from '../components/CustomerPortal';
import BarberDashboard from '../components/BarberDashboard';
import AdminDashboard from '../components/AdminDashboard';

const Dashboard = () => {
  const location = useLocation();
  const [userRole, setUserRole] = useState('customer'); // 'customer', 'barber', 'admin'

  const dashboards = [
    { role: 'customer', label: 'Customer Portal', icon: User, path: '/dashboard', component: CustomerPortal },
    { role: 'barber', label: 'Barber Dashboard', icon: Scissors, path: '/dashboard/barber', component: BarberDashboard },
    { role: 'admin', label: 'Admin Panel', icon: Shield, path: '/dashboard/admin', component: AdminDashboard },
  ];

  const currentDashboard = dashboards.find(d => d.role === userRole);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-barber-black">
      <div className="max-w-7xl mx-auto">
        {/* Header with Role Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0 mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                Dashboard
              </h1>
              <p className="text-gray-400">
                Welcome back! Manage your appointments and profile
              </p>
            </div>
            
            {/* Quick Book Button */}
            <Link to="/book" className="btn-primary flex items-center space-x-2 w-fit">
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Role Tabs */}
          <div className="flex flex-wrap gap-3">
            {dashboards.map((dashboard) => {
              const Icon = dashboard.icon;
              const isActive = dashboard.role === userRole;
              
              return (
                <button
                  key={dashboard.role}
                  onClick={() => setUserRole(dashboard.role)}
                  className={`
                    flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300
                    ${isActive 
                      ? 'bg-barber-gold text-barber-black shadow-gold' 
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{dashboard.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Dashboard Content */}
        <motion.div
          key={userRole}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {userRole === 'customer' && <CustomerPortal />}
          {userRole === 'barber' && <BarberDashboard />}
          {userRole === 'admin' && <AdminDashboard />}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

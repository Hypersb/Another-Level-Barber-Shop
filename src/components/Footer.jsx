import { Link } from 'react-router-dom';
import { Scissors, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import shopConfig from '../config/shopConfig';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-barber-black to-gray-900 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-barber-gold to-barber-darkgold p-2 rounded-lg">
                <Scissors className="w-6 h-6 text-barber-black" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-gradient">
                  Another Level
                </h3>
                <p className="text-xs text-gray-400 -mt-1">Barber Shop</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              {shopConfig.description}
            </p>
            <div className="flex space-x-3">
              <a
                href={shopConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href={shopConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href={shopConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-sky-500 hover:bg-sky-600 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold text-barber-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-barber-gold transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/book"
                  className="text-gray-400 hover:text-barber-gold transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  to="/barbers"
                  className="text-gray-400 hover:text-barber-gold transition-colors"
                >
                  Our Barbers
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-gray-400 hover:text-barber-gold transition-colors"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-display font-semibold text-barber-gold mb-4">
              Popular Services
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Classic Haircut</li>
              <li>Premium Fade</li>
              <li>Hair Design</li>
              <li>Beard Trim & Shape</li>
              <li>Hot Towel Shave</li>
              <li>Full Service Package</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-semibold text-barber-gold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-barber-gold flex-shrink-0 mt-0.5" />
                <span>{shopConfig.contact.address.street}<br />{shopConfig.contact.address.city}, {shopConfig.contact.address.state} {shopConfig.contact.address.zip}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-barber-gold flex-shrink-0" />
                <a href={`tel:${shopConfig.contact.phone.replace(/\D/g, '')}`} className="hover:text-barber-gold transition-colors">
                  {shopConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-barber-gold flex-shrink-0" />
                <a href={`mailto:${shopConfig.contact.email}`} className="hover:text-barber-gold transition-colors">
                  {shopConfig.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Business Hours</h5>
              <p className="text-gray-400 text-sm">
                Mon - Fri: {shopConfig.hours.monday.open} - {shopConfig.hours.monday.close}<br />
                Saturday: {shopConfig.hours.saturday.open} - {shopConfig.hours.saturday.close}<br />
                Sunday: {shopConfig.hours.sunday.open} - {shopConfig.hours.sunday.close}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>© {currentYear} Another Level Barber Shop. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-barber-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-barber-gold transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-barber-gold transition-colors">
              Cancellation Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

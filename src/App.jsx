import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import Home from './pages/Home';
import Book from './pages/Book';
import Barbers from './pages/Barbers';
import Dashboard from './pages/Dashboard';

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('barbershop'); // 'barbershop' or 'forest'

  useEffect(() => {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'barbershop';
    setTheme(savedTheme);
    
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className={`min-h-screen ${theme === 'forest' ? 'theme-forest' : 'theme-barbershop'}`}>
        <div className={`text-white min-h-screen transition-colors duration-300 ${
          theme === 'forest' ? 'bg-forest-dark' : 'bg-barber-black'
        }`}>
          <Navbar theme={theme} setTheme={setTheme} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<Book />} />
            <Route path="/barbers" element={<Barbers />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
          </Routes>
          <Footer />
          <PWAInstallPrompt />
        </div>
      </div>
    </Router>
  );
}

export default App;

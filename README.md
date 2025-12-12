# 💈 Another Level Barber Shop — Modern Booking Web App

A fully responsive, stylish booking platform designed for Another Level Barber Shop, featuring online scheduling, barber dashboards, service management, and a premium user experience. Built with React, Tailwind CSS, and Framer Motion for smooth animations and modern UI.

![Another Level Barber Shop](https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=400&fit=crop)

## 🎨 Features

### Customer Features
- ✅ **Online Appointment Booking** - Choose barber → choose service → choose available time slot
- ✅ **Real-Time Availability** - Book only open time slots, updated instantly
- ✅ **Service Menu** - Haircuts, fades, beard trims, designs, premium services
- ✅ **Customer Portal** - View upcoming appointments, manage profile, cancel bookings
- ✅ **Mobile-Friendly UI** - Designed for fast booking from phones

### Barber Features
- ✅ **Barber Dashboard** - View daily/weekly appointments
- ✅ **Accept/Decline Bookings** - Full control of their schedule
- ✅ **Client Notes** - Track preferences (fade type, beard shape, etc.)
- ✅ **Earnings Overview** - Completed cuts, tips, and payouts

### Admin (Shop Owner) Features
- ✅ **Manage Barbers** - Add/edit/remove barber profiles
- ✅ **Service Management** - Add/delete services & prices
- ✅ **Full Shop Calendar View** - See all appointments
- ✅ **Revenue Analytics** - Track business performance
- ✅ **Customer Management** - View client history and statistics

### UI/UX Features
- ✅ **Smooth Framer Motion Animations** - Page transitions, hover effects, loading states
- ✅ **Elegant Dark/Light Mode** - Toggle between themes
- ✅ **Modern Barber-Themed Color Palette** - Black, gold, white, chrome
- ✅ **Animated Loading Screen** - With Another Level logo
- ✅ **Hover Effects & Glass UI** - Premium feel with card animations

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **React Router** - Client-side routing
- **date-fns** - Modern date utility library
- **Lucide React** - Beautiful icon library

### Build Tool
- **Vite** - Next generation frontend tooling

### Recommended Backend
- **Node.js + Express** - API server
- **MongoDB** - Database for shop data, schedules, users
- **JWT Authentication** - Secure user authentication
- **Cloudinary** - Image hosting for barber photos

## 📁 Project Structure

```
another-level-barber-shop/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation with mobile menu
│   │   ├── Hero.jsx                # Landing hero section
│   │   ├── Services.jsx            # Service listing with filters
│   │   ├── BookingForm.jsx         # Multi-step booking flow
│   │   ├── Calendar.jsx            # Date picker with availability
│   │   ├── BarberCard.jsx          # Barber profile cards
│   │   ├── BarberDashboard.jsx     # Barber appointment management
│   │   ├── AdminDashboard.jsx      # Admin panel with analytics
│   │   ├── CustomerPortal.jsx      # Customer appointment view
│   │   ├── Testimonials.jsx        # Customer reviews
│   │   ├── Footer.jsx              # Site footer
│   │   └── LoadingScreen.jsx       # Animated splash screen
│   ├── data/
│   │   ├── barbers.js              # Barber profiles & schedules
│   │   └── services.js             # Service catalog
│   ├── pages/
│   │   ├── Home.jsx                # Landing page
│   │   ├── Book.jsx                # Booking page
│   │   ├── Barbers.jsx             # Barber directory
│   │   └── Dashboard.jsx           # Role-based dashboard
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── public/
├── tailwind.config.js              # Tailwind configuration
├── vite.config.js                  # Vite configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🎨 Customization

### 1. Shop Branding
Update colors and fonts in `tailwind.config.js`:
```javascript
colors: {
  barber: {
    black: '#0A0A0A',
    gold: '#D4AF37',
    // Add your brand colors
  }
}
```

### 2. Barber Profiles
Edit `src/data/barbers.js` to add your barbers:
```javascript
{
  id: 1,
  name: "Your Barber Name",
  specialty: "Specialty",
  image: "image-url",
  workingHours: { /* schedule */ },
  prices: { basic: 40, premium: 60 }
}
```

### 3. Services
Modify `src/data/services.js`:
```javascript
{
  id: 1,
  name: "Service Name",
  description: "Description",
  duration: 30,
  price: 40,
  category: "haircut"
}
```

### 4. Contact Information
Update shop details in `src/components/Footer.jsx`:
- Address
- Phone number
- Email
- Social media links
- Opening hours

## 📱 Responsive Design

The app is fully responsive and optimized for:
- 📱 **Mobile** - Touch-optimized booking flow
- 📱 **Tablet** - Barber dashboard on shop counter
- 💻 **Desktop** - Full admin panel

## 🎯 Key Features Breakdown

### Booking System
1. **Select Barber** - Browse profiles with ratings and specialties
2. **Choose Service** - Filter by category, see prices and duration
3. **Pick Date & Time** - Real-time availability based on barber schedules
4. **Enter Details** - Contact information and special requests
5. **Confirmation** - Instant booking confirmation

### Dashboard Views
- **Customer Portal** - Manage appointments, view history, update profile
- **Barber Dashboard** - Accept/decline bookings, view daily schedule, track earnings
- **Admin Panel** - Manage barbers, services, customers, and view analytics

### Animations
- Page transitions with Framer Motion
- Card hover effects
- Loading animations
- Smooth scroll behaviors
- Interactive button states

## 🔧 Backend Integration (TODO)

To make this a fully functional app, you'll need to:

1. **Set up API endpoints:**
   - POST /api/bookings - Create appointment
   - GET /api/bookings/:id - Get appointment details
   - PUT /api/bookings/:id - Update appointment
   - DELETE /api/bookings/:id - Cancel appointment
   - GET /api/barbers - List barbers
   - GET /api/services - List services

2. **Add authentication:**
   - User registration/login
   - JWT token management
   - Protected routes
   - Role-based access control

3. **Database schema:**
   - Users (customers, barbers, admins)
   - Appointments
   - Services
   - Availability/Schedules

4. **Notifications:**
   - Email confirmations (SendGrid/Mailgun)
   - SMS reminders (Twilio)
   - Push notifications

## 🎨 Color Palette

- **Primary Gold:** `#D4AF37`
- **Dark Gold:** `#B8941E`
- **Light Gold:** `#F4E4B7`
- **Black:** `#0A0A0A`
- **Silver/Chrome:** `#C0C0C0`

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "framer-motion": "^10.16.16",
  "date-fns": "^3.0.0",
  "lucide-react": "^0.294.0",
  "tailwindcss": "^3.3.6",
  "vite": "^5.0.8"
}
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Manual Hosting
```bash
npm run build
# Upload dist/ folder to your hosting provider
```

## 📝 License

MIT License - feel free to use this project for your own barber shop!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For questions or support, contact: info@anotherlevel.com

---

**Built with ❤️ for Another Level Barber Shop**

# 🔧 Customization Guide - Another Level Barber Shop

This guide will help you customize the app for your barbershop.

## 📱 Social Media Links

### Update Instagram, Facebook, Twitter

**File**: `src/config/shopConfig.js`

```javascript
social: {
  instagram: "https://www.instagram.com/YOUR_INSTAGRAM_HANDLE",
  facebook: "https://www.facebook.com/YOUR_PAGE_NAME",
  twitter: "https://twitter.com/YOUR_TWITTER_HANDLE",
  tiktok: "https://www.tiktok.com/@YOUR_TIKTOK_HANDLE"
}
```

**When users click the Instagram icon**, it will open YOUR Instagram profile!

---

## 🏢 Business Information

### Update Contact Details

**File**: `src/config/shopConfig.js`

```javascript
contact: {
  phone: "(555) 123-4567",        // Your phone number
  email: "your@email.com",        // Your email
  address: {
    street: "123 Your Street",
    city: "Your City",
    state: "CA",
    zip: "12345"
  }
}
```

### Update Business Hours

```javascript
hours: {
  monday: { open: "9:00 AM", close: "8:00 PM", closed: false },
  tuesday: { open: "9:00 AM", close: "8:00 PM", closed: false },
  // ... customize each day
  sunday: { open: "CLOSED", close: "", closed: true }  // Set closed: true for days off
}
```

---

## 🎨 Theme System

The app has TWO professional themes:

### 1. **Barbershop Theme** (Default)
- Classic black background
- Gold accents
- Modern, sleek design

### 2. **Forest Theme**
- Natural green colors
- Earth tones
- Organic, nature-inspired

**Users can switch themes** by clicking the theme button in the navigation bar!

### Customize Theme Colors

**File**: `tailwind.config.js`

```javascript
colors: {
  barber: {
    black: '#0A0A0A',    // Main background
    gold: '#D4AF37',     // Accent color
    // Change these to match your brand!
  },
  forest: {
    dark: '#1A2F1A',     // Forest background
    pine: '#2D5016',     // Green accent
    // Customize forest theme colors
  }
}
```

---

## 👨‍💼 Add Your Barbers

**File**: `src/data/barbers.js`

```javascript
{
  id: 1,
  name: "Your Barber Name",
  specialty: "Fades & Line-ups",
  experience: "8+ years",
  image: "URL_TO_PHOTO",  // Use professional headshot
  rating: 4.9,
  reviews: 150,
  bio: "Brief description of the barber...",
  skills: ["Fades", "Designs", "Beard Trim"],
  availability: {
    monday: { start: "09:00", end: "18:00" },
    // ... set for each day
  }
}
```

**Where to get images:**
- Use real barber photos (professional headshots)
- Or use placeholder from: unsplash.com

---

## ✂️ Update Services & Prices

**File**: `src/data/services.js`

```javascript
{
  id: 1,
  name: "Adult Haircut",
  price: 35,           // YOUR PRICE
  duration: 30,        // Minutes
  description: "Classic cut with style consultation",
  popular: true,       // Show as "Popular"
  image: "URL_TO_IMAGE"
}
```

### Service Categories

Add or remove categories:
- Haircuts
- Beard Services
- Hair Designs
- Premium Packages
- Kids Cuts

---

## 🚫 Remove Demo Content

### Remove Demo Appointments

**Files to check:**
- `src/components/BarberDashboard.jsx`
- `src/components/CustomerPortal.jsx`

Look for `demoAppointments` and replace with empty array `[]`:

```javascript
const [appointments, setAppointments] = useState([]);  // Empty = no demo data
```

### Remove Placeholder Text

Search for these phrases and replace:
- "Lorem ipsum" → Real descriptions
- "(555) 123-4567" → Your real phone
- "123 Main Street" → Your real address

---

## 🔔 Booking System

### Customize Booking Rules

**File**: `src/config/shopConfig.js`

```javascript
booking: {
  advanceBookingDays: 30,      // How far ahead can book
  cancellationHours: 24,       // Cancellation deadline
  slotDuration: 30,            // Appointment length (minutes)
  bufferTime: 10,              // Gap between appointments
  depositRequired: false,      // Require deposits?
  depositAmount: 10           // Deposit amount if enabled
}
```

---

## 🖼️ Add Your Shop Photos

### Hero Section Background

**File**: `src/components/Hero.jsx`

Replace the background with your shop photo:

```jsx
<div className="hero-background" 
     style={{ backgroundImage: "url('YOUR_SHOP_PHOTO.jpg')" }}>
```

### Gallery Section

Create a gallery folder: `src/assets/gallery/`

Add photos:
- `shop-front.jpg`
- `interior-1.jpg`
- `interior-2.jpg`
- `barber-action-1.jpg`

---

## 📊 Enable/Disable Features

**File**: `src/config/shopConfig.js`

```javascript
features: {
  onlineBooking: true,        // Allow online booking?
  customerPortal: true,       // Customer accounts?
  barberDashboard: true,      // Barber can see schedule?
  adminDashboard: true,       // Admin panel?
  emailNotifications: false,  // Send email confirmations?
  smsNotifications: false,    // Send SMS reminders?
  payments: false,            // Accept online payments?
  loyaltyProgram: false,      // Loyalty points system?
  reviews: true               // Allow customer reviews?
}
```

Set to `false` to hide features!

---

## 🚀 Going Live

### Before Launch Checklist:

- [ ] Update all social media links
- [ ] Add real barber photos and info
- [ ] Set correct business hours
- [ ] Add real phone/email/address
- [ ] Update service prices
- [ ] Remove demo appointments
- [ ] Test booking system
- [ ] Test mobile responsiveness
- [ ] Add your logo image
- [ ] Update favicon

### Deploy:

```bash
# Build production version
npm run build

# Deploy to Vercel (recommended)
vercel deploy

# Or Netlify
netlify deploy
```

---

## 🆘 Need Help?

### Common Issues:

**Instagram button not working?**
- Check the URL format in `shopConfig.js`
- Make sure it starts with `https://`

**Theme not switching?**
- Clear browser cache
- Check browser console for errors

**Barbers not showing?**
- Verify `barbers.js` export is correct
- Check image URLs are valid

---

## 📞 Support

For questions or custom development:
- Email: support@example.com
- Documentation: [Link to full docs]

---

Made with ❤️ for Another Level Barber Shop

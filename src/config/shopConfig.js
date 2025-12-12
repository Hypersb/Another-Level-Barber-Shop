// Shop Configuration - Update this file with your business information

export const shopConfig = {
  // Business Information
  name: "Another Level",
  tagline: "Barbershop",
  description: "Utah's premier Barber Shop - where every haircut is on Another Level. Winner Best of State 2024 🥇",
  
  // Contact Information
  contact: {
    phone: "(801) 555-CUTS",
    email: "info@anotherlevelbarbershop.com",
    address: {
      street: "631 W. North Temple #600",
      city: "Salt Lake City",
      state: "Utah",
      zip: "84116",
      full: "631 W. North Temple #600, Salt Lake City, Utah 84116"
    }
  },
  
  // Business Hours
  hours: {
    monday: { open: "9:00 AM", close: "8:00 PM", closed: false },
    tuesday: { open: "9:00 AM", close: "8:00 PM", closed: false },
    wednesday: { open: "9:00 AM", close: "8:00 PM", closed: false },
    thursday: { open: "9:00 AM", close: "8:00 PM", closed: false },
    friday: { open: "9:00 AM", close: "8:00 PM", closed: false },
    saturday: { open: "8:00 AM", close: "7:00 PM", closed: false },
    sunday: { open: "10:00 AM", close: "5:00 PM", closed: false }
  },
  
  // Social Media Links
  social: {
    instagram: "https://www.instagram.com/anotherlevelbarbershop/?hl=en",
    facebook: "https://www.facebook.com/anotherlevel.barbershop",
    twitter: "https://twitter.com/anotherlevel_bs",
    tiktok: "https://www.tiktok.com/@anotherlevel_barbershop"
  },
  
  // Booking Settings
  booking: {
    advanceBookingDays: 30,
    cancellationHours: 24,
    slotDuration: 30, // minutes
    bufferTime: 10, // minutes between appointments
    depositRequired: false,
    depositAmount: 0
  },
  
  // Feature Flags
  features: {
    onlineBooking: true,
    customerPortal: true,
    barberDashboard: true,
    adminDashboard: true,
    emailNotifications: true,
    smsNotifications: false,
    payments: false,
    loyaltyProgram: false,
    reviews: true
  }
};

export default shopConfig;

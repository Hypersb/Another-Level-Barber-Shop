export const barbers = [
  {
    id: 1,
    name: "Arthur 'Prince Of Cuts'",
    specialty: "Artistic Cuts & Detail Work",
    bio: "Originally from California 'the city of angels', Arthur brings his love of painting and sculpting to his craft of barbering. Paying attention to detail is something he lives up to! Barber/Owner with a passion for creating masterpieces.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 428,
    experience: "10+ years",
    role: "Barber/Owner",
    certifications: ["Master Barber", "Artistic Detail Specialist"],
    workingHours: {
      monday: { start: "09:00", end: "20:00" },
      tuesday: { start: "09:00", end: "20:00" },
      wednesday: { start: "09:00", end: "20:00" },
      thursday: { start: "09:00", end: "20:00" },
      friday: { start: "09:00", end: "20:00" },
      saturday: { start: "08:00", end: "19:00" },
      sunday: { start: "10:00", end: "17:00" }
    },
    prices: {
      basic: 40,
      premium: 55,
      shave: 45
    }
  },
  {
    id: 2,
    name: "Colby 'Calhoun Cuts'",
    specialty: "All-Around Expert",
    bio: "Our man Colby holds his own when it comes to this barbering craft. With 12 years in this field, you know he's well-rounded and can deliver top-notch service and flawless cuts! As Shop Manager, he ensures every client gets the Another Level experience.",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 392,
    experience: "12 years",
    role: "Barber/Shop Manager",
    certifications: ["Master Barber", "Shop Management"],
    workingHours: {
      monday: { start: "09:00", end: "20:00" },
      tuesday: { start: "09:00", end: "20:00" },
      wednesday: { start: "09:00", end: "20:00" },
      thursday: { start: "09:00", end: "20:00" },
      friday: { start: "09:00", end: "20:00" },
      saturday: { start: "08:00", end: "19:00" },
      sunday: { start: "10:00", end: "17:00" }
    },
    prices: {
      basic: 40,
      premium: 55,
      shave: 45
    }
  },
  {
    id: 3,
    name: "Luis",
    specialty: "Fades, Comb-overs & All-Around Cuts",
    bio: "From fades to comb-overs to just an all-around good cut, Luis brings that heat. His love of sports and barbering are a good combo for some good conversation and a haircut that will keep you coming back!",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 315,
    experience: "8+ years",
    role: "Barber",
    certifications: ["Professional Barber", "Fade Specialist"],
    workingHours: {
      monday: { start: "09:00", end: "20:00" },
      tuesday: { start: "09:00", end: "20:00" },
      wednesday: { start: "09:00", end: "20:00" },
      thursday: { start: "09:00", end: "20:00" },
      friday: { start: "09:00", end: "20:00" },
      saturday: { start: "08:00", end: "19:00" },
      sunday: { closed: true }
    },
    prices: {
      basic: 40,
      premium: 55,
      shave: 45
    }
  }
];

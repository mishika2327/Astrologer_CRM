'use strict';

require('dotenv').config();
const { testConnection } = require('../config/database');
const { User, Customer, Consultation, Appointment, Gemstone } = require('../models');

const seed = async () => {
  await testConnection();

  console.log('🌱  Seeding database…');

  // ── Users ────────────────────────────────────────────────────────────────
  const admin = await User.create({
    name: 'Admin User', email: 'admin@astrocrm.com',
    password: 'admin123', role: 'admin'
  });
  const astrologer = await User.create({
    name: 'Pt. Ramesh Sharma', email: 'ramesh@astrocrm.com',
    password: 'astro123', role: 'astrologer'
  });

  // ── Customers ─────────────────────────────────────────────────────────────
  const customers = await Customer.bulkCreate([
    { fullName: 'Priya Gupta',    email: 'priya@example.com',  phone: '9876543210', dateOfBirth: '1990-06-15', birthTime: '08:30:00', birthPlace: 'Delhi'   },
    { fullName: 'Rahul Verma',    email: 'rahul@example.com',  phone: '9123456780', dateOfBirth: '1985-11-22', birthTime: '14:00:00', birthPlace: 'Mumbai'  },
    { fullName: 'Anita Singh',    email: 'anita@example.com',  phone: '9988776655', dateOfBirth: '1995-03-08', birthTime: '06:15:00', birthPlace: 'Jaipur'  },
    { fullName: 'Suresh Patel',   email: null,                 phone: '8877665544', dateOfBirth: '1978-09-30', birthTime: null,       birthPlace: 'Surat'   },
    { fullName: 'Kavya Nair',     email: 'kavya@example.com',  phone: '7766554433', dateOfBirth: '2000-01-12', birthTime: '22:45:00', birthPlace: 'Kochi'   }
  ]);

  // ── Consultations ─────────────────────────────────────────────────────────
  await Consultation.bulkCreate([
    { customerId: customers[0].id, astrologerName: 'Pt. Ramesh Sharma', consultationDate: '2024-05-10', consultationType: 'natal_chart',    notes: 'Full birth chart analysis done.',  status: 'completed' },
    { customerId: customers[1].id, astrologerName: 'Pt. Ramesh Sharma', consultationDate: '2024-06-01', consultationType: 'career',         notes: 'Career change advice given.',      status: 'completed' },
    { customerId: customers[2].id, astrologerName: 'Pt. Ramesh Sharma', consultationDate: '2024-06-20', consultationType: 'relationship',   notes: 'Compatibility report prepared.',   status: 'scheduled' },
    { customerId: customers[3].id, astrologerName: 'Pt. Ramesh Sharma', consultationDate: '2024-07-05', consultationType: 'remedies',       notes: 'Gemstone and yantra remedies.',    status: 'scheduled' }
  ]);

  // ── Appointments ──────────────────────────────────────────────────────────
  const today = new Date().toISOString().split('T')[0];
  await Appointment.bulkCreate([
    { customerId: customers[0].id, appointmentDate: today,        appointmentTime: '10:00:00', purpose: 'Annual Chart Review',   status: 'confirmed' },
    { customerId: customers[2].id, appointmentDate: today,        appointmentTime: '11:30:00', purpose: 'Marriage Muhurat',      status: 'pending'   },
    { customerId: customers[4].id, appointmentDate: today,        appointmentTime: '14:00:00', purpose: 'New Business Timing',   status: 'confirmed' },
    { customerId: customers[1].id, appointmentDate: '2024-07-20', appointmentTime: '09:00:00', purpose: 'Career Consultation',   status: 'pending'   }
  ]);

  // ── Gemstones ─────────────────────────────────────────────────────────────
  await Gemstone.bulkCreate([
    { gemstoneName: 'Ruby',      zodiacSign: 'Leo',         benefits: 'Boosts confidence, leadership, and vitality. Associated with the Sun.',          priceRange: '₹1,000 – ₹20,000/carat'  },
    { gemstoneName: 'Pearl',     zodiacSign: 'Cancer',      benefits: 'Promotes emotional balance, intuition, and calm. Associated with the Moon.',      priceRange: '₹500 – ₹5,000/piece'     },
    { gemstoneName: 'Emerald',   zodiacSign: 'Gemini',      benefits: 'Enhances intellect, communication, and business acumen. Associated with Mercury.',priceRange: '₹3,000 – ₹50,000/carat'  },
    { gemstoneName: 'Yellow Sapphire', zodiacSign: 'Sagittarius', benefits: 'Brings wisdom, prosperity, and spiritual growth. Associated with Jupiter.', priceRange: '₹5,000 – ₹80,000/carat'  },
    { gemstoneName: 'Diamond',   zodiacSign: 'Libra',       benefits: 'Improves relationships, luxury, and artistic talents. Associated with Venus.',    priceRange: '₹20,000 – ₹5,00,000/carat'},
    { gemstoneName: 'Blue Sapphire', zodiacSign: 'Capricorn', benefits: 'Accelerates career, discipline, and spiritual progress. Associated with Saturn.',priceRange: '₹10,000 – ₹2,00,000/carat'},
    { gemstoneName: "Gomed (Hessonite)", zodiacSign: 'Aquarius', benefits: 'Clears confusion, bad habits, and Rahu-related issues.',                     priceRange: '₹1,000 – ₹15,000/carat'  },
    { gemstoneName: 'Cat\'s Eye', zodiacSign: 'Scorpio',    benefits: 'Protection, sudden gains, and spiritual liberation. Associated with Ketu.',       priceRange: '₹2,000 – ₹30,000/carat'  }
  ]);

  console.log('✅  Seed complete!');
  console.log('   👤 admin@astrocrm.com / admin123');
  console.log('   🔮 ramesh@astrocrm.com / astro123');
  process.exit(0);
};

seed().catch(err => {
  console.error('❌  Seeding failed:', err);
  process.exit(1);
});

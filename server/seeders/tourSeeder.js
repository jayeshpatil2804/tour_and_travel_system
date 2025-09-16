import mongoose from 'mongoose';
import dotenv from 'dotenv';
import TourPackage from '../models/TourPackage.js';
import connectDB from '../config/db.js';

dotenv.config();

const tours = [
  {
    title: "Rajasthan Royal Heritage Tour",
    description: "Experience the royal grandeur of Rajasthan with visits to magnificent palaces, forts, and cultural sites. Discover the rich heritage of the Pink City Jaipur, the Blue City Jodhpur, and the Golden City Jaisalmer.",
    location: "Rajasthan, India",
    price: 2500,
    duration: 7,
    maxGroupSize: 15,
    images: [
      "https://images.pexels.com/photos/3889928/pexels-photo-3889928.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/3560133/pexels-photo-3560133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    transportType: ['bus'],
    departureTime: '6:00 AM',
    availableSeats: 12,
    amenities: ['WiFi', 'Meals', 'Guide', 'Hotel Pickup', 'AC Transport'],
    featured: true,
    popularity: 95,
    itinerary: [
      {
        day: 1,
        title: "Arrival in Jaipur - The Pink City",
        description: "Arrive in Jaipur, check into hotel, evening visit to local markets",
        activities: ["Hotel check-in", "City Palace visit", "Local market exploration"]
      },
      {
        day: 2,
        title: "Jaipur Sightseeing",
        description: "Full day exploring Amber Fort, Hawa Mahal, and Jantar Mantar",
        activities: ["Amber Fort", "Hawa Mahal", "Jantar Mantar", "City Palace"]
      },
      {
        day: 3,
        title: "Jaipur to Jodhpur",
        description: "Travel to Jodhpur, the Blue City, evening at leisure",
        activities: ["Travel to Jodhpur", "Hotel check-in", "Clock Tower market visit"]
      },
      {
        day: 4,
        title: "Jodhpur Exploration",
        description: "Visit Mehrangarh Fort and Jaswant Thada",
        activities: ["Mehrangarh Fort", "Jaswant Thada", "Umaid Bhawan Palace"]
      },
      {
        day: 5,
        title: "Jodhpur to Jaisalmer",
        description: "Journey to the Golden City of Jaisalmer",
        activities: ["Travel to Jaisalmer", "Hotel check-in", "Sunset at Gadisar Lake"]
      },
      {
        day: 6,
        title: "Jaisalmer Desert Experience",
        description: "Explore Jaisalmer Fort and enjoy desert safari",
        activities: ["Jaisalmer Fort", "Patwon Ki Haveli", "Desert Safari", "Cultural evening"]
      },
      {
        day: 7,
        title: "Departure",
        description: "Final shopping and departure",
        activities: ["Shopping", "Check-out", "Departure"]
      }
    ],
    availableDates: [
      new Date('2024-03-15'),
      new Date('2024-04-10'),
      new Date('2024-05-05'),
      new Date('2024-10-15'),
      new Date('2024-11-10'),
      new Date('2024-12-05')
    ],
    inclusions: [
      "6 nights accommodation in heritage hotels",
      "All meals (breakfast, lunch, dinner)",
      "AC transportation throughout",
      "Professional guide",
      "All entrance fees",
      "Desert safari with cultural program",
      "Airport/railway station transfers"
    ],
    exclusions: [
      "Flight tickets",
      "Personal expenses",
      "Tips and gratuities",
      "Travel insurance",
      "Any additional activities not mentioned"
    ],
    difficulty: "Easy",
    rating: 4.8,
    reviewCount: 156
  },
  {
    title: "Kerala Backwaters & Hill Stations",
    description: "Discover the serene backwaters of Alleppey and the misty hill stations of Munnar in God's Own Country.",
    location: "Kerala, India",
    price: 1800,
    duration: 5,
    maxGroupSize: 20,
    images: [
      "https://images.pexels.com/photos/1684151/pexels-photo-1684151.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/33045/tea-plantation-tea-production-green-asia.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/2471171/pexels-photo-2471171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/158648/kerala-india-backwaters-boat-158648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    transportType: ['bus'],
    departureTime: '7:00 AM',
    availableSeats: 18,
    amenities: ['WiFi', 'Meals', 'Guide', 'Hotel Pickup'],
    featured: true,
    popularity: 88,
    difficulty: "Easy",
    rating: 4.6,
    reviewCount: 203
  },
  {
    title: "Goa Beach Paradise",
    description: "Relax on pristine beaches, enjoy water sports, and experience the vibrant nightlife of Goa.",
    location: "Goa, India",
    price: 1200,
    duration: 4,
    maxGroupSize: 25,
    images: [
        "https://images.pexels.com/photos/1024849/pexels-photo-1024849.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/240526/pexels-photo-240526.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/3889986/pexels-photo-3889986.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    transportType: ['bus'],
    departureTime: '8:00 AM',
    availableSeats: 22,
    amenities: ['WiFi', 'Meals', 'Guide', 'Hotel Pickup'],
    featured: false,
    popularity: 82,
    difficulty: "Easy",
    rating: 4.4,
    reviewCount: 178
  },
  {
    title: "Himalayan Adventure Trek",
    description: "Challenge yourself with breathtaking treks through the majestic Himalayas and experience mountain culture.",
    location: "Himachal Pradesh, India",
    price: 3200,
    duration: 10,
    maxGroupSize: 12,
    images: [
      "https://images.pexels.com/photos/547114/pexels-photo-547114.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/673857/pexels-photo-673857.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    transportType: ['bus'],
    departureTime: '5:00 AM',
    availableSeats: 8,
    amenities: ['Guide', 'Trekking Equipment', 'Meals', 'First Aid'],
    featured: true,
    popularity: 91,
    difficulty: "Challenging",
    rating: 4.9,
    reviewCount: 89
  },
  {
    title: "Golden Triangle Classic",
    description: "Explore India's most famous tourist circuit covering Delhi, Agra, and Jaipur with iconic monuments.",
    location: "Delhi-Agra-Jaipur, India",
    price: 2200,
    duration: 6,
    maxGroupSize: 18,
    images: [
        "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/3889928/pexels-photo-3889928.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/3584343/pexels-photo-3584343.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        "https://images.pexels.com/photos/3932955/pexels-photo-3932955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    transportType: ['train'],
    departureTime: '6:30 AM',
    availableSeats: 15,
    amenities: ['WiFi', 'Meals', 'Guide', 'Hotel Pickup', 'AC Transport'],
    featured: true,
    popularity: 94,
    difficulty: "Easy",
    rating: 4.7,
    reviewCount: 267
  },
  {
    title: "Spiritual Varanasi Experience",
    description: "Witness the spiritual heart of India with Ganga Aarti, ancient temples, and cultural immersion.",
    location: "Varanasi, India",
    price: 1500,
    duration: 3,
    maxGroupSize: 16,
    images: [
      "https://images.pexels.com/photos/2507007/pexels-photo-2507007.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/3889986/pexels-photo-3889986.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/2471171/pexels-photo-2471171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/3584343/pexels-photo-3584343.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    transportType: ['train'],
    departureTime: '7:30 AM',
    availableSeats: 14,
    amenities: ['Guide', 'Meals', 'Boat Ride', 'Temple Visits'],
    featured: false,
    popularity: 76,
    difficulty: "Easy",
    rating: 4.3,
    reviewCount: 134
  }
];

const seedTours = async () => {
  try {
    await connectDB();

    // Clear existing tours
    await TourPackage.deleteMany({});
    console.log('🗑️  Existing tours cleared');

    // Insert new tours
    const createdTours = await TourPackage.insertMany(tours);
    console.log(`✅ ${createdTours.length} tours seeded successfully`);

    console.log('🎯 Tours seeded:');
    createdTours.forEach(tour => {
      console.log(`   - ${tour.title} (${tour.location}) - ₹${tour.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding tours:', error);
    process.exit(1);
  }
};

// Run seeder if called directly
if (process.argv[2] === '--seed') {
  seedTours();
}

export default seedTours;
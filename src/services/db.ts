import { mockDb, isFirebaseMock } from './firebase';
import { PLACES, EXPERIENCES, HOMESTAYS, CULTURE_DIARY, COMMUNITY_STORIES, PRESETS_ARCHIVES } from '../data';
import { Place, Experience, Stay, Story, ArchiveTrip, CultureTopic } from '../types';

// collections mapping:
// Users, Destinations, Homestays, Hotels, Resorts, Restaurants, Cafes, Experiences, Events, Trips, Bookings, Reviews, JourneyArchives, CommunityPosts, TravelAlerts, Notifications

export const seedDatabase = async () => {
  // Check if seeded already
  const dests = await mockDb.getCollection('Destinations');
  if (dests.length === 0) {
    console.log("KODAG: Seeding database with Coorg curated resources...");
    
    // 1. Destinations (Separated by categories)
    await mockDb.setCollection('Destinations', PLACES);

    // 2. Homestays
    await mockDb.setCollection('Homestays', HOMESTAYS.filter(s => s.type === 'Homestay' || s.type === 'Coffee Estate Stay'));

    // 3. Hotels
    await mockDb.setCollection('Hotels', [
      {
        id: "madikeri-palace-hotel",
        name: "Madikeri Palace Hotel",
        type: "Hotel",
        host: "Hotel Manager",
        price: 3200,
        rating: 4.3,
        reviews: 210,
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        description: "A comfortable business hotel located in the heart of Madikeri town, offering premium rooms and quick city access.",
        amenities: ["Room Service", "Free Parking", "WiFi", "Restaurant", "AC Rooms"],
        nearbyAttractions: ["Madikeri Fort", "Raja's Seat"],
        nearbyCafes: ["Ainmane Cafe"],
        nearbyExperiences: ["Coffee Tasting"],
        coordinates: { lat: 12.4205, lng: 75.7390 },
        tags: ["WiFi", "Parking", "Family Friendly"]
      }
    ]);

    // 4. Resorts
    await mockDb.setCollection('Resorts', [
      {
        id: "coorg-cliff-resort",
        name: "Coorg Cliff Resort",
        type: "Resort",
        host: "Resort Front Desk",
        price: 8500,
        rating: 4.7,
        reviews: 420,
        img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
        description: "Set atop a mountain cliff in Hunasalu, this resort features a stunning infinity pool, sunset points, and valley views.",
        amenities: ["Infinity Pool", "Mountain Treks", "Indoor games", "Spa", "Multi-cuisine Diner"],
        nearbyAttractions: ["Abbey Falls", "Harangi Dam"],
        nearbyCafes: ["Ainmane Cafe"],
        nearbyExperiences: ["Plantation Walk"],
        coordinates: { lat: 12.3880, lng: 75.7950 },
        tags: ["Pool", "Mountain View", "Family Friendly", "Breakfast"]
      }
    ]);

    // 5. Restaurants
    await mockDb.setCollection('Restaurants', [
      { id: "tiger-tiger", name: "Tiger Tiger Restaurant", specialty: "Authentic Kodava Pork", priceRange: "Moderate", rating: 4.6 },
      { id: "coorg-cuisine", name: "Coorg Cuisine", specialty: "Traditional Dumplings", priceRange: "Budget", rating: 4.7 }
    ]);

    // 6. Cafes
    await mockDb.setCollection('Cafes', [
      { id: "cafe-ainmane", name: "Ainmane Coffee House", specialty: "Civet Brew", priceRange: "Premium", rating: 4.8 }
    ]);

    // 7. Experiences
    await mockDb.setCollection('Experiences', EXPERIENCES);

    // 8. Events
    await mockDb.setCollection('Events', [
      { id: "event-kailpodh", name: "Kailpodh Archery Contest", date: "2026-09-03", location: "Madikeri grounds" },
      { id: "event-puthari", name: "Puthari Harvest Rituals", date: "2026-11-23", location: "Nalknad Palace" }
    ]);

    // 9. Users
    await mockDb.setCollection('Users', [
      { id: "user-1", name: "Aisha Verma", email: "aisha.verma@example.com", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80", role: "explorer" },
      { id: "user-admin", name: "KODAG Admin", email: "admin@kodag.co", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80", role: "admin" }
    ]);

    // 10. Trips & Bookings
    await mockDb.setCollection('Trips', []);
    await mockDb.setCollection('Bookings', []);

    // 11. Reviews
    await mockDb.setCollection('Reviews', [
      { id: "rev-1", stayId: "victorian-verandaz", author: "Sneha K.", comment: "Gorgeous plantation walks! The coffee smells amazing.", rating: 5 },
      { id: "rev-2", stayId: "school-thota-stay", author: "Vikram P.", comment: "Incredible hospitality and authentic Kadambuttu.", rating: 5 }
    ]);

    // 12. JourneyArchives
    await mockDb.setCollection('JourneyArchives', PRESETS_ARCHIVES);

    // 13. CommunityPosts
    await mockDb.setCollection('CommunityPosts', COMMUNITY_STORIES);

    // 14. TravelAlerts
    await mockDb.setCollection('TravelAlerts', [
      { id: "alert-1", type: "road", message: "Fog warning near Tadiandamol peaks between 05:00 AM and 09:00 AM." },
      { id: "alert-2", type: "weather", message: "Heavy showers forecasted for Virajpet curve sectors." }
    ]);

    // 15. Notifications
    await mockDb.setCollection('Notifications', [
      { id: "notif-1", title: "Trip compilation completed", date: "Just now" }
    ]);

    // 16. Stays (Combined collection of Homestays, Hotels, Resorts)
    // To support stays categories in details
    const homestays = HOMESTAYS.map(h => ({ ...h, category: 'Homestay' }));
    const hotels = [
      {
        id: "madikeri-palace-hotel",
        name: "Madikeri Palace Hotel",
        type: "Hotel",
        category: "Hotel",
        host: "Hotel Manager",
        price: 3200,
        rating: 4.3,
        reviews: 210,
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        description: "A comfortable business hotel located in the heart of Madikeri town, offering premium rooms and quick city access.",
        amenities: ["Room Service", "Free Parking", "WiFi", "Restaurant", "AC Rooms"],
        nearbyAttractions: ["Madikeri Fort", "Raja's Seat"],
        nearbyCafes: ["Ainmane Cafe"],
        nearbyExperiences: ["Coffee Tasting"],
        coordinates: { lat: 12.4205, lng: 75.7390 },
        tags: ["WiFi", "Parking", "Family Friendly"],
        reviewsList: [{ user: "Aditi S.", text: "Decent hotel, clean sheets.", rating: 4 }]
      }
    ];
    const resorts = [
      {
        id: "coorg-cliff-resort",
        name: "Coorg Cliff Resort",
        type: "Resort",
        category: "Resort",
        host: "Resort Front Desk",
        price: 8500,
        rating: 4.7,
        reviews: 420,
        img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
        description: "Set atop a mountain cliff in Hunasalu, this resort features a stunning infinity pool, sunset points, and valley views.",
        amenities: ["Infinity Pool", "Mountain Treks", "Indoor games", "Spa", "Multi-cuisine Diner"],
        nearbyAttractions: ["Abbey Falls", "Harangi Dam"],
        nearbyCafes: ["Ainmane Cafe"],
        nearbyExperiences: ["Plantation Walk"],
        coordinates: { lat: 12.3880, lng: 75.7950 },
        tags: ["Pool", "Mountain View", "Family Friendly", "Breakfast"],
        reviewsList: [{ user: "Rahul K.", text: "Infinity pool was fantastic!", rating: 5 }]
      }
    ];
    
    // Combining into a main stays seed list
    const mainStaysSeed = [
      ...homestays,
      ...hotels,
      ...resorts,
      {
        id: "misty-woods-treehouse",
        name: "Misty Woods Treehouse",
        type: "Eco Resort",
        category: "Tree House",
        host: "Vipin Das",
        price: 9500,
        rating: 4.8,
        reviews: 65,
        img: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=1200&q=80",
        description: "Elevated 15 feet high in the rainforest canopy, this wooden treehouse offers a rustic but luxurious experience.",
        amenities: ["Canopy deck", "Trekking guide", "Bonfire", "Hot Water", "Organic meals"],
        nearbyAttractions: ["Tadiandamol Peak"],
        nearbyCafes: ["Fifth Gen Cafe"],
        nearbyExperiences: ["Bird Watching"],
        coordinates: { lat: 12.2380, lng: 75.6880 },
        tags: ["Mountain View", "WiFi", "Breakfast"],
        reviewsList: [{ user: "Karuna M.", text: "Sleeping in the canopy was surreal.", rating: 5 }]
      },
      {
        id: "ibnii-eco-lodge",
        name: "The Ibnii Eco Resort",
        type: "Eco Resort",
        category: "Eco Lodge",
        host: "Eco Concierge",
        price: 15200,
        rating: 4.9,
        reviews: 180,
        img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
        description: "A luxury eco-lodge designed around sustainable principles, tucked away inside a sprawling former coffee estate.",
        amenities: ["Spa", "Eco Walks", "Organic Garden", "Infinity Pool", "Yoga Shala"],
        nearbyAttractions: ["Dubare Elephant Camp"],
        nearbyCafes: ["Ainmane Cafe"],
        nearbyExperiences: ["Estate Walk & Coffee Tasting"],
        coordinates: { lat: 12.4385, lng: 75.7620 },
        tags: ["Pool", "Breakfast", "WiFi", "Family Friendly"],
        reviewsList: [{ user: "Devansh G.", text: "Utterly serene and sustainable.", rating: 5 }]
      }
    ];

    await mockDb.setCollection('Stays', mainStaysSeed);

    console.log("KODAG: Seeding database completed.");
  }
};

// Generic Collection CRUD operations wrapper
export const db = {
  get: async (collection: string): Promise<any[]> => {
    await seedDatabase();
    return await mockDb.getCollection(collection);
  },
  
  save: async (collection: string, doc: any): Promise<any> => {
    return await mockDb.addDocument(collection, doc);
  },

  update: async (collection: string, id: string, doc: any): Promise<void> => {
    return await mockDb.updateDocument(collection, id, doc);
  },

  delete: async (collection: string, id: string): Promise<void> => {
    return await mockDb.deleteDocument(collection, id);
  }
};

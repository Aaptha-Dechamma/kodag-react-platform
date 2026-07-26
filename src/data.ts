import { Place, Experience, Cafe, Stay, Story, ArchiveTrip, CultureTopic } from './types';

export const PLACES: Place[] = [
  {
    id: "abbey-falls",
    name: "Abbey Falls",
    category: "waterfalls",
    description: "Located near Madikeri, this roaring waterfall cascade is nestled within coffee and spice plantations. A hanging bridge offers a perfect mist-sprayed view.",
    img: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "₹100 per person",
    openingHours: "09:00 AM - 05:00 PM daily",
    bestTimeToVisit: "Monsoon season (July to October) for full water flow.",
    travelTips: [
      "Paths can be slippery when wet; wear sturdy footwear.",
      "Leech socks are recommended during heavy rains.",
      "Plastic items are restricted inside the plantation area."
    ],
    coordinates: { lat: 12.4589, lng: 75.7412 },
    weatherAdvice: {
      sunny: "Great time to visit the hanging bridge. Bright skies make for beautiful landscape shots.",
      rainy: "Spectacular flow during heavy rain, but be prepared for leeches and carry an umbrella."
    },
    nearbyCafes: ["Ainmane Coffee House", "The Falls (at The Tamara)"],
    nearbyRestaurants: ["Coorg Food Court", "Tiger Tiger Restaurant"],
    nearbyAttractions: ["Madikeri Fort", "Raja's Seat"]
  },
  {
    id: "rajas-seat",
    name: "Raja's Seat",
    category: "viewpoints",
    description: "A scenic garden and seasonal viewpoint once frequented by the Kings of Kodagu to watch sunsets over the mist-covered valleys.",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "₹20 for Garden entry, ₹40 for Toy Train ride",
    openingHours: "06:00 AM - 08:00 PM daily",
    bestTimeToVisit: "October to March. Early mornings offer thick mist, while evenings showcase stunning sunsets.",
    travelTips: [
      "Arrive by 05:00 PM to secure a seating spot before sunset.",
      "The musical fountain show starts at 07:00 PM on weekends.",
      "Great spot for child strollers and family picnics."
    ],
    coordinates: { lat: 12.4150, lng: 75.7380 },
    weatherAdvice: {
      sunny: "Golden hour yields stunning photography of the valleys.",
      rainy: "Thick fog completely covers the valleys, creating a highly mystical, zero-visibility atmosphere."
    },
    nearbyCafes: ["Coffee Cup Madikeri", "The Wheel Cafe"],
    nearbyRestaurants: ["East End Hotel", "Raintree Restaurant"],
    nearbyAttractions: ["Madikeri Fort", "Abbey Falls"]
  },
  {
    id: "school-thota-estate",
    name: "School Thota Coffee Estate",
    category: "coffee-estates",
    description: "A functional, historic coffee plantation dating back to 1878, featuring guided walking trails under towering shade trees.",
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "₹500 for Guided Tour with Brew Tasting",
    openingHours: "10:00 AM - 04:00 PM by reservation",
    bestTimeToVisit: "November to February (Coffee picking and blossom seasons).",
    travelTips: [
      "Prior booking is mandatory for estate access.",
      "Wear full trousers to prevent insect bites during estate walks.",
      "Pick up fresh packages of estate-ground Arabica from the host."
    ],
    coordinates: { lat: 12.2285, lng: 75.8115 },
    weatherAdvice: {
      sunny: "Warm, shaded trails make walking comfortable.",
      rainy: "Smells of fresh mud and damp bark are incredible. Bring leech protection socks."
    },
    nearbyCafes: ["Fifth Gen Coffee Room", "Ainmane Coffee House"],
    nearbyRestaurants: ["Coorg Cuisine", "Tiger Tiger Restaurant"],
    nearbyAttractions: ["Nagarhole Park", "Irppu Falls"]
  },
  {
    id: "nagarhole-wildlife",
    name: "Nagarhole National Park",
    category: "wildlife",
    description: "Also known as Rajiv Gandhi National Park, this reserve hosts elephants, tigers, leopards, and over 270 bird species.",
    img: "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1602491453977-63a53d5552b9?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "₹150 for Indians, ₹1500 for Foreigners (Jeep/Bus extra)",
    openingHours: "Safari timings: 06:00 AM - 09:00 AM and 03:00 PM - 06:00 PM",
    bestTimeToVisit: "April to May (Dry season drives animals to waterholes), or November to February.",
    travelTips: [
      "Pre-book safaris online through the Forest Department portal.",
      "Maintain absolute silence and do not wear bright colored clothes.",
      "No food items or plastic wraps are allowed inside safari vehicles."
    ],
    coordinates: { lat: 12.0292, lng: 76.1604 },
    weatherAdvice: {
      sunny: "Animals frequently congregate around lakes and river banks.",
      rainy: "Heavy downpours may cancel forest safari vehicles due to muddy tracks."
    },
    nearbyCafes: ["Forest Edge Cafe", "Kabi Lodge Brews"],
    nearbyRestaurants: ["Kabini River Dine", "Safari Grill"],
    nearbyAttractions: ["Kabini River Backwaters", "Irppu Falls"]
  },
  {
    id: "madikeri-fort-heritage",
    name: "Madikeri Fort & Palace",
    category: "heritage",
    description: "A historic 17th-century fort rebuilt in brick by Tipu Sultan, containing a palace, museum, and stone elephant sculptures.",
    img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "Free entry",
    openingHours: "10:00 AM - 05:30 PM (Closed on Mondays)",
    bestTimeToVisit: "Throughout the year.",
    travelTips: [
      "The museum section requires about 45 minutes to browse fully.",
      "Check out the rare archeological relics inside the central gallery.",
      "Excellent spot for photography around the outer brick ramparts."
    ],
    coordinates: { lat: 12.4210, lng: 75.7397 },
    weatherAdvice: {
      sunny: "Clear lighting is perfect for capturing the stone structure.",
      rainy: "Great place to explore since the palace chambers offer indoor museum shelter."
    },
    nearbyCafes: ["The Wheel Cafe", "Ainmane Coffee House"],
    nearbyRestaurants: ["Raintree Restaurant", "Coorg Cuisine"],
    nearbyAttractions: ["Raja's Seat", "Abbey Falls"]
  },
  {
    id: "namdroling-monastery",
    name: "Namdroling Golden Temple",
    category: "temples",
    description: "The largest teaching center of Nyingma lineage of Tibetan Buddhism, featuring three massive gold-plated Buddha statues.",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "Free entry (Parking ₹30)",
    openingHours: "09:00 AM - 06:00 PM daily",
    bestTimeToVisit: "October to March. Visited during festivals like Tibetan New Year for monk rituals.",
    travelTips: [
      "Maintain absolute silence inside the prayer halls.",
      "Photography is allowed, but do not touch the altars or statues.",
      "Sample local Tibetan momos and thukpa at the surrounding stalls."
    ],
    coordinates: { lat: 12.4495, lng: 75.9675 },
    weatherAdvice: {
      sunny: "Golden statues glow intensely under noon sunlight.",
      rainy: "Outdoor temple grounds are paved and accessible during rain."
    },
    nearbyCafes: ["Pema Cafe", "Golden Brews"],
    nearbyRestaurants: ["Tibet Kitchen", "Grand Durbar"],
    nearbyAttractions: ["Kaveri Nisargadhama", "Harangi Dam"]
  },
  {
    id: "coorg-heritage-museum",
    name: "Coorg Heritage Museum",
    category: "museums",
    description: "A small private museum displaying ancient weapons, traditional Kodava costumes, and farming tools.",
    img: "https://images.unsplash.com/photo-1566121318574-df63a23a31c5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566121318574-df63a23a31c5?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "₹50 per person",
    openingHours: "09:30 AM - 05:00 PM daily",
    bestTimeToVisit: "Year-round.",
    travelTips: [
      "The curator offers a brief walkthrough of Kodava history.",
      "Check out the traditional Kupya (ceremonial warrior tunic) collection.",
      "Great rainy day activity."
    ],
    coordinates: { lat: 12.4312, lng: 75.7288 },
    weatherAdvice: {
      sunny: "Nice stopover during city tours.",
      rainy: "Fully covered indoor museum, ideal shelter during heavy downpours."
    },
    nearbyCafes: ["Ainmane Cafe", "Coffee Cup Madikeri"],
    nearbyRestaurants: ["Coorg Food Court", "Raintree Restaurant"],
    nearbyAttractions: ["Madikeri Fort", "Raja's Tomb"]
  },
  {
    id: "kabbe-hills-drive",
    name: "Kabbe Hills Scenic Route",
    category: "scenic-drives",
    description: "A breathtaking road winding through high-altitude grasslands near Kakkabe, opening up views of the Western Ghat boundaries.",
    img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "Free access",
    openingHours: "Open 24 hours (Recommended daytime driving only)",
    bestTimeToVisit: "August to January (Post-monsoon greenery).",
    travelTips: [
      "Check tire conditions; roads are winding with steep drops.",
      "Avoid traveling during high fog warning periods.",
      "Ensure fuel tank is full; fuel stations are rare near the peak."
    ],
    coordinates: { lat: 12.2355, lng: 75.6690 },
    weatherAdvice: {
      sunny: "Magnificent panoramas stretching into Kerala hills.",
      rainy: "Extremely risky driving due to zero visibility fog and road moss."
    },
    nearbyCafes: ["Fifth Gen Cafe Container", "The Falls (at The Tamara)"],
    nearbyRestaurants: ["Kakkabe Estate Dining", "Coorg Cuisine"],
    nearbyAttractions: ["Chelavara Falls", "Tadiandamol Peak"]
  },
  {
    id: "chiklihole-reservoir",
    name: "Chiklihole Reservoir",
    category: "hidden-gems",
    description: "A peaceful reservoir built across a tributary of River Cauvery, featuring a unique semi-circular dam design that overflows in monsoons.",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80"
    ],
    entryFee: "Free access",
    openingHours: "08:00 AM - 05:00 PM daily",
    bestTimeToVisit: "June to September (Monsoon spillover period).",
    travelTips: [
      "No food stalls are available nearby; carry your own water.",
      "Ensure you return before sunset as wild elephants roam the forest path.",
      "Quiet photography spot without large tourist crowds."
    ],
    coordinates: { lat: 12.4350, lng: 75.8660 },
    weatherAdvice: {
      sunny: "Serene picnics by the reservoir margins.",
      rainy: "Beautiful overflowing water cascades make this spectacular."
    },
    nearbyCafes: ["Golden Brews Cafe", "Nisargadhama Cafe"],
    nearbyRestaurants: ["Tibet Kitchen", "Grand Durbar"],
    nearbyAttractions: ["Namdroling Golden Temple", "Harangi Dam"]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-plantation-tour",
    name: "Coffee Plantation Walks",
    category: "Coffee Plantation Tours",
    price: 600,
    duration: "2 Hours",
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
    description: "Walk under the thick jungle canopy of an organic coffee estate. Learn about shade-grown cultivation, pepper vine harvesting, and cardamom picking."
  },
  {
    id: "exp-tasting",
    name: "Coffee Tasting & Cupping",
    category: "Coffee Tasting",
    price: 800,
    duration: "1.5 Hours",
    img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80",
    description: "Master the art of coffee tasting. Learn to identify fragrance notes, acidity profiles, and roast strengths of Arabica and Robusta blends."
  },
  {
    id: "exp-cooking",
    name: "Kodava Cooking Masterclass",
    category: "Kodava Cooking Classes",
    price: 1200,
    duration: "3 Hours",
    img: "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=600&q=80",
    description: "Cook alongside a local estate hostess. Prepare classic Pandi Curry using dark Kachampuli extract and steam Kadambuttu (rice dumplings)."
  },
  {
    id: "exp-village-walk",
    name: "Heritage Village Walks",
    category: "Village Walks",
    price: 500,
    duration: "2.5 Hours",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    description: "Stroll through quiet rural hamlets, visiting ancestral houses (Ainmanes) and learning about traditional local farming practices."
  },
  {
    id: "exp-camping",
    name: "Forest Ridge Camping",
    category: "Camping",
    price: 2500,
    duration: "Overnight",
    img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80",
    description: "Camp out under the clear skies on a safe ridge overlooking valleys. Enjoy campfire dining, stargazing sessions, and misty sunrises."
  },
  {
    id: "exp-safari",
    name: "Jeep Safari to Mandalpatti Peak",
    category: "Jeep Safari",
    price: 3500,
    duration: "3 Hours",
    img: "https://images.unsplash.com/photo-1533512930330-4ac257c86793?auto=format&fit=crop&w=600&q=80",
    description: "Ride an open 4x4 off-road jeep through steep forest terrain to the misty meadows of Mandalpatti for a sunrise views."
  },
  {
    id: "exp-rafting",
    name: "Whitewater Rafting (Barapole)",
    category: "River Rafting",
    price: 1500,
    duration: "2 Hours",
    img: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=600&q=80",
    description: "Tackle Class II-IV rapids along the roaring Barapole River. Adrenaline pumping action under the supervision of expert guides."
  },
  {
    id: "exp-bird-watching",
    name: "Canopy Bird Watching",
    category: "Bird Watching",
    price: 700,
    duration: "3 Hours",
    img: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=600&q=80",
    description: "Spot endemic birds like the Malabar Grey Hornbill, Emerald Dove, and Scarlet Minivet with expert naturalists."
  },
  {
    id: "exp-photo-tour",
    name: "Misty Landscapes Photo Tour",
    category: "Photography Tours",
    price: 1800,
    duration: "4 Hours",
    img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
    description: "Capture the mists, winding plantation roads, and waterfalls under the guidance of a landscape photographer."
  },
  {
    id: "exp-farm-visit",
    name: "Beekeeping & Farm Experience",
    category: "Farm Visits",
    price: 450,
    duration: "2 Hours",
    img: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80",
    description: "Learn honey extraction, organic vegetable farming, and feed farm animals in a sustainable homestead setting."
  },
  {
    id: "exp-artisan",
    name: "Bamboocraft Artisan Workshops",
    category: "Artisan Workshops",
    price: 900,
    duration: "3 Hours",
    img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
    description: "Sit with local artisans and weave traditional storage baskets or custom home decor accessories from organic bamboo fibers."
  },
  {
    id: "exp-festival",
    name: "Kailpodh Martial Rituals",
    category: "Festival Experiences",
    price: 1100,
    duration: "3 Hours",
    img: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=600&q=80",
    description: "Witness the weapon-cleaning rituals and join traditional archery contests during the annual Kailpodh festival (September)."
  }
];

export const CAFES: Cafe[] = [
  {
    id: "ainmane-cafe",
    name: "Ainmane Café Center",
    description: "Premium coffee outlet famous for signature Civet kaapi, single origin estate blends, and organic Coorg spices.",
    img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 12.4208, lng: 75.7410 },
    specialty: "Civet Coffee & Spiced Blends"
  },
  {
    id: "wheel-cafe",
    name: "The Wheel Café",
    description: "A gorgeous retro boutique cafe overlooking the valley, serving hand-poured coffee drippers and warm cinnamon buns.",
    img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 12.4180, lng: 75.7350 },
    specialty: "Drip Coffee & Pastries"
  },
  {
    id: "fifth-gen-cafe",
    name: "Fifth Gen Coffee Room",
    description: "An eco-friendly shipping container cafe situated inside a coffee estate. Famous for cold brews and estate walks.",
    img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 12.2310, lng: 75.6720 },
    specialty: "Nitro Cold Brew"
  }
];

export const HOMESTAYS: Stay[] = [
  {
    id: "victorian-verandaz",
    name: "Victorian Verandaz",
    type: "Coffee Estate Stay",
    host: "The Chennapas",
    price: 4500,
    rating: 4.8,
    reviews: 142,
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description: "A beautiful, colonial-style heritage bungalow built in 1892, set directly inside an active Arabica coffee estate. Wake up to the aroma of fresh blossoms.",
    amenities: ["Colonial architecture", "Estate walks", "Bonfire", "Pet Friendly", "Homecooked food"],
    nearbyAttractions: ["Abbey Falls", "Madikeri Fort"],
    nearbyCafes: ["Ainmane Cafe", "The Wheel Cafe"],
    nearbyExperiences: ["Coffee Plantation Tour", "Coffee Tasting"],
    coordinates: { lat: 12.4410, lng: 75.7520 },
    tags: ["Colonial Heritage", "Plantation Stay"]
  },
  {
    id: "school-thota-stay",
    name: "School Thota Bungalow",
    type: "Homestay",
    host: "Aiyappa family",
    price: 5200,
    rating: 4.9,
    reviews: 98,
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    description: "A gorgeous tiled bungalow built in the late 19th century, featuring wide wooden verandahs, estate views, and authentic Kodava hospitality.",
    amenities: ["Heritage structure", "Verandah seatings", "Bonfire night", "Bird watching trails", "Wi-Fi"],
    nearbyAttractions: ["Dubare Elephant Camp", "Chelavara Falls"],
    nearbyCafes: ["Ainmane Cafe"],
    nearbyExperiences: ["Kodava Cooking Class", "Village Walk"],
    coordinates: { lat: 12.2190, lng: 75.7120 },
    tags: ["Heritage Bungalow", "Highly Rated"]
  },
  {
    id: "tamara-eco-resort",
    name: "The Tamara Coorg",
    type: "Eco Resort",
    host: "Resort Concierge",
    price: 18500,
    rating: 4.9,
    reviews: 320,
    img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    description: "Nestled in the lush hills of Kabbinakad, this eco-resort features elevated wooden cottages suspended in the forest canopy, private decks, and a glass-bottom bridge overlooking a waterfall.",
    amenities: ["Glass Bridge", "Organic Plantation Walks", "Spa & Wellness", "Infinity Pool", "Gourmet Restaurant"],
    nearbyAttractions: ["Tadiandamol Peak", "Chelavara Falls"],
    nearbyCafes: ["The Falls (at The Tamara)"],
    nearbyExperiences: ["Coffee Plantation Tour", "Coffee Tasting"],
    coordinates: { lat: 12.2405, lng: 75.7275 },
    tags: ["Luxury Stay", "Eco Resort"]
  }
];

export const CULTURE_DIARY: CultureTopic[] = [
  {
    id: "culture-history",
    title: "History of Kodagu",
    category: "History of Kodagu",
    content: "Kodagu's history is unique. Ruled by the Haleri dynasty from the 17th century, it maintained its sovereignty despite challenges from Hyder Ali and Tipu Sultan of Mysore, largely due to the martial prowess of the local tribes. In 1834, the British annexed Coorg after deposing Chikka Virarajendra. The region remained a separate 'Part C' state in independent India until it was merged into Mysore (now Karnataka) in 1956.",
    img: "https://images.unsplash.com/photo-1566121318574-df63a23a31c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-community",
    title: "The Kodava Community",
    category: "Kodava Community",
    content: "The Kodavas are a land-owning warrior group native to Coorg. Known for their distinct social customs, traditional attire, and physical build, their traditions center around weapon worship, ancestor reverence (Karanas), and land holdings. Men wear the ceremonial 'Kupya' (black double-breasted tunic) and carry the 'Peeche Kathi' (dagger), while women drape sarees in a unique back-pleated style called 'Kodava Seere'.",
    img: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-coffee",
    title: "Coffee Heritage",
    category: "Coffee Heritage",
    content: "Coffee cultivation began in Coorg in the mid-19th century when British planters established commercial estates. Today, Coorg accounts for over 35% of India's coffee. The region produces both Arabica and Robusta, grown under a two-tier canopy of native forest trees (like rosewood and jackfruit) alongside black pepper vines and cardamom. This organic shade-grown method gives Coorg coffee its uniquely mild, aromatic flavor.",
    img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-cuisine",
    title: "Authentic Cuisine",
    category: "Cuisine",
    content: "Kodava cuisine is highly seasonal and distinct. The star dish is 'Pandi Curry' (pork curry slow-cooked with roasted spices and sour 'Kachampuli' extract, a dark Garcinia vinegar). It is eaten with 'Kadambuttu' (steamed spherical rice dumplings), 'Akki Roti' (soft rice flatbreads), or 'Noolputtu' (rice string hoppers). Wild bamboo shoot curries and steamed jackfruit cakes are common monsoon delicacies.",
    img: "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-homes",
    title: "Traditional Homes (Ainmanes)",
    category: "Traditional Homes",
    content: "An 'Ainmane' is the ancestral home of a Kodava clan (okku). Built on raised stone platforms to withstand monsoons, these homes feature sloping tiled roofs, central open courtyards (Nelakki), and dark hand-carved wooden pillars. They serve as the central meeting point for clan rituals, marriages, and festivals, anchoring generations of family members to their ancestral soil.",
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-festivals",
    title: "Festivals of Kodagu",
    category: "Festivals",
    content: "• Kailpodh (September): Worshipping and cleaning agricultural and martial weapons. Mock target-shooting and feast ceremonies are held.\n• Kaveri Sankramana (October): Commemorates the holy river's birth at Talakaveri. Water from the spring is collected as holy theertha.\n• Puthari (November/December): The harvest festival. Under the full moon, paddy crops are cut with traditional gunshots and dances.",
    img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-etiquette",
    title: "Travel Etiquette",
    category: "Travel Etiquette",
    content: "• Stays & Homes: Always remove footwear before entering the dining area of a homestay unless invited otherwise.\n• Temples: Dress modestly at sacred sites like Talakaveri and Bylakuppe. Knees and shoulders should be covered.\n• Photography: Ask permission before taking pictures of local families, ancestral shrines, or private plantation estates.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-responsible",
    title: "Responsible Tourism",
    category: "Responsible Tourism",
    content: "Coorg has a fragile forest ecosystem. Help preserve it:\n• Say no to plastic: Avoid littering plastic cups or bottles on treks.\n• Respect wildlife: Maintain distance in Nagarhole and keep noise levels down.\n• Support local: Buy spices and honey directly from local farmers and artisans rather than corporate outlets.",
    img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-packing",
    title: "Packing Guide",
    category: "Packing Guide",
    content: "• Monsoons: Bring a high-grade windproof umbrella, quick-dry clothes, and leech protection socks.\n• Winters & Trekking: Pack warm hoodies/fleeces (nights can drop to 12°C), robust trekking shoes, and insect repellent sprays.\n• General: Carry a multi-port charger adapter, a steel water bottle to refill, and motion sickness medication for winding roads.",
    img: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "culture-seasonal",
    title: "Seasonal Guide",
    category: "Seasonal Guide",
    content: "• Monsoon (June-September): Intense rainfall, surging waterfalls, but trekking trails are slippery.\n• Post-Monsoon (October-January): Mist-covered valleys, pleasant mornings, and the white blossoms of coffee plants.\n• Summer (February-May): Dry and cool, perfect for spotting wildlife in Nagarhole, although waterfalls are reduced to trickles.",
    img: "https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&w=600&q=80"
  }
];

export const COMMUNITY_STORIES: Story[] = [
  {
    id: "story-1",
    author: "Rohan Sharma",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
    title: "Misty Sunrise at Mandalpatti Peak",
    content: "Woke up at 4:30 AM to catch a local 4x4 jeep to Mandalpatti. The breeze was freezing, but watching the golden light break through a thick layer of rolling clouds was a magical feeling. Strongly recommend booking the jeep in advance!",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    likes: 342,
    comments: [
      { user: "Sneha K.", text: "Wow! What time did you reach the top?" },
      { user: "Rohan Sharma", text: "Around 5:45 AM, just before the sun peeked out!" }
    ],
    saved: false,
    liked: false
  },
  {
    id: "story-2",
    author: "Aisha Verma",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    title: "Living in a 19th Century Estate Bungalow",
    content: "Spent my weekend at School Thota. The smell of roasting coffee beans, the sounds of birds, and eating hot Kadambuttu with chicken curry on a rainy verandah was exactly the escape I needed from Bangalore's chaotic traffic.",
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
    likes: 512,
    comments: [
      { user: "Vikram P.", text: "Did you buy any spices from the host?" },
      { user: "Aisha Verma", text: "Yes! Some fresh black pepper and organic cardamom." }
    ],
    saved: true,
    liked: true
  }
];

export const PRESETS_ARCHIVES: ArchiveTrip[] = [
  {
    id: "arch-1",
    title: "Coorg Mist Quest",
    dates: "Oct 12 - Oct 15, 2025",
    days: 4,
    distance: "185 km",
    stats: { stays: 1, coffee: 12, waterfalls: 2, treks: 1 },
    posterImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    favoriteDestination: "Mandalpatti Peak",
    summary: "A thrilling adventure starting from Madikeri's historic spots, scaling Tadiandamol peak under a clear sky, coffee estate walks at Kakkabe, and concluding with spicy Pandi curry in Virajpet.",
    visited: ["Raja's Seat", "Mandalpatti Peak", "Tadiandamol Peak", "Chelavara Falls"],
    photos: [
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=300&q=80"
    ]
  }
];

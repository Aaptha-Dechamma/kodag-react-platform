import React, { useState, useEffect } from 'react';
import { Stay, Trip } from '../types';
import { db } from '../services/db';
import { Button } from '../components/Button';
import { Heart, Star, ChevronLeft, ChevronRight, Calendar, User, Eye, MapPin, Coffee, Utensils, Compass } from 'lucide-react';
import { Modal } from '../components/Modal';

interface BookProps {
  currentTrip: Trip | null;
  onBookStay: (stay: Stay) => void;
  onShowToast: (msg: string) => void;
  isLoggedIn: boolean;
  onTriggerAuth: (redirectView: string) => void;
  savedStays: string[];
  onSaveStay: (stayId: string) => void;
}

export const Book: React.FC<BookProps> = ({
  currentTrip,
  onBookStay,
  onShowToast,
  isLoggedIn,
  onTriggerAuth,
  savedStays,
  onSaveStay
}) => {
  const [stays, setStays] = useState<Stay[]>([]);
  const [expandedStayId, setExpandedStayId] = useState<string | null>(null);
  const [galleryIndexes, setGalleryIndexes] = useState<{ [key: string]: number }>({});
  
  // Date booking selector variables
  const [checkIn, setCheckIn] = useState(currentTrip?.arrivalDate || "2026-10-12");
  const [checkOut, setCheckOut] = useState(currentTrip?.departureDate || "2026-10-15");

  // Filters State
  const [filters, setFilters] = useState({
    budget: false,
    luxury: false,
    pool: false,
    coffeeEstate: false,
    mountainView: false,
    petFriendly: false,
    familyFriendly: false,
    breakfast: false,
    parking: false,
    wifi: false
  });

  // Stays categories
  const categories = [
    'All Stays', 'Homestay', 'Coffee Estate Stay', 'Hotel', 'Resort', 'Luxury Villa', 'Eco Lodge', 'Tree House'
  ];
  const [activeCategory, setActiveCategory] = useState('All Stays');

  useEffect(() => {
    fetchStays();
  }, []);

  const fetchStays = async () => {
    const list = await db.get('Stays');
    setStays(list);
  };

  const handleFilterToggle = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGallerySlide = (stayId: string, direction: 'prev' | 'next', max: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const curr = galleryIndexes[stayId] || 0;
    let next = curr;
    if (direction === 'prev') {
      next = curr === 0 ? max - 1 : curr - 1;
    } else {
      next = curr === max - 1 ? 0 : curr + 1;
    }
    setGalleryIndexes(prev => ({ ...prev, [stayId]: next }));
  };

  const handleWishlistToggle = (stay: Stay, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      onShowToast("Authentication required to wishlist stays.");
      onTriggerAuth('book');
      return;
    }
    onSaveStay(stay.id);
    const isSaved = savedStays.includes(stay.id);
    onShowToast(isSaved ? `Removed "${stay.name}" from wishlist.` : `Saved "${stay.name}" to wishlist.`);
  };

  const handleBookNow = (stay: Stay) => {
    if (!isLoggedIn) {
      onShowToast("Authentication required to confirm bookings.");
      onTriggerAuth('book');
      return;
    }
    // Verify booking window dates
    onBookStay(stay);
  };

  // Filter Stays dynamically
  const filteredStays = stays.filter(s => {
    // 1. Category Filter
    if (activeCategory !== 'All Stays' && s.category !== activeCategory) return false;

    // 2. Budget / Luxury Filter
    if (filters.budget && s.price > 5000) return false;
    if (filters.luxury && s.price < 10000) return false;

    // 3. Amenities Filters
    if (filters.pool && !s.amenities.some(a => a.toLowerCase().includes('pool'))) return false;
    if (filters.coffeeEstate && !s.tags.some(t => t.toLowerCase().includes('plantation') || t.toLowerCase().includes('estate'))) return false;
    if (filters.mountainView && !s.tags.some(t => t.toLowerCase().includes('mountain') || t.toLowerCase().includes('view') || t.toLowerCase().includes('landscape'))) return false;
    if (filters.petFriendly && !s.amenities.some(a => a.toLowerCase().includes('pet'))) return false;
    if (filters.familyFriendly && !s.tags.some(t => t.toLowerCase().includes('family') || t.toLowerCase().includes('rated'))) return false;
    if (filters.breakfast && !s.amenities.some(a => a.toLowerCase().includes('breakfast') || a.toLowerCase().includes('meals') || a.toLowerCase().includes('cuisine'))) return false;
    if (filters.parking && !s.amenities.some(a => a.toLowerCase().includes('parking') || a.toLowerCase().includes('garage'))) return false;
    if (filters.wifi && !s.amenities.some(a => a.toLowerCase().includes('wi-fi') || a.toLowerCase().includes('wifi') || a.toLowerCase().includes('internet'))) return false;

    return true;
  });

  // Calculate nights
  const getNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 3600 * 24));
    return nights > 0 ? nights : 3; // fallback to 3
  };

  const nightsCount = getNights();

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Lodging Coorg Style</span>
        <h2 className="font-header text-4xl font-bold">Book Verified Stays</h2>
        <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">
          {currentTrip 
            ? `Verified stays matching your trip setup: ${currentTrip.daysCount} Days, group: ${currentTrip.travelType}.`
            : 'Explore custom eco-resorts, organic coffee homestays, and canopy treehouses in Coorg.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="flex flex-col gap-6 bg-white/50 dark:bg-[#121814]/50 p-6 rounded-lg border border-neutral-200/50 dark:border-neutral-800/50 h-fit">
          <div>
            <h3 className="font-header font-bold text-base mb-3">Granular Filters</h3>
            <hr className="border-neutral-200/30 dark:border-neutral-800/30 mb-4" />
          </div>

          {/* Pricing Tiers */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Price Tier</span>
            <label className="flex items-center gap-2.5 text-xs cursor-pointer select-none">
              <input type="checkbox" checked={filters.budget} onChange={() => handleFilterToggle('budget')} className="w-4 h-4 accent-forest-green" />
              <span>Budget (Under ₹5,000/night)</span>
            </label>
            <label className="flex items-center gap-2.5 text-xs cursor-pointer select-none">
              <input type="checkbox" checked={filters.luxury} onChange={() => handleFilterToggle('luxury')} className="w-4 h-4 accent-forest-green" />
              <span>Luxury (Above ₹10,000/night)</span>
            </label>
          </div>

          {/* Core Attributes */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Lodging Features</span>
            {[
              { key: 'pool', label: '🏊 Pool' },
              { key: 'coffeeEstate', label: '☕ Coffee Estate' },
              { key: 'mountainView', label: '⛰️ Mountain View' },
              { key: 'petFriendly', label: '🐕 Pet Friendly' },
              { key: 'familyFriendly', label: '👪 Family Friendly' },
              { key: 'breakfast', label: '🍳 Breakfast Included' },
              { key: 'parking', label: '🚗 Parking Space' },
              { key: 'wifi', label: '💻 High-speed Wi-Fi' }
            ].map(item => (
              <label key={item.key} className="flex items-center gap-2.5 text-xs cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={filters[item.key as keyof typeof filters]} 
                  onChange={() => handleFilterToggle(item.key as any)}
                  className="w-4 h-4 accent-forest-green"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Listings Workspace */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          
          {/* Category sub-tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 border-b border-neutral-200/50 dark:border-neutral-800/50">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                  activeCategory === cat 
                    ? 'bg-forest-green dark:bg-[#3ed175] text-white dark:text-[#0a0e0b] shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Stays List */}
          {filteredStays.length === 0 ? (
            <div className="text-center py-20 text-xs text-neutral-400">
              No verified lodging matches active filters. Try clearing checkbox rules.
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {filteredStays.map(stay => {
                const isExpanded = expandedStayId === stay.id;
                const isSaved = savedStays.includes(stay.id);
                
                // Multi-gallery images
                const gallery = stay.gallery || [stay.img, stay.img, stay.img];
                const activeImgIdx = galleryIndexes[stay.id] || 0;

                return (
                  <div 
                    key={stay.id} 
                    className="glass-panel rounded-lg overflow-hidden flex flex-col gap-6 shadow-sm hover:shadow-md transition-all duration-300 border border-neutral-200/50 dark:border-neutral-800/50"
                  >
                    
                    {/* Main row card */}
                    <div className="flex flex-col md:flex-row gap-6 p-6">
                      {/* Image slider frame */}
                      <div className="relative w-full md:w-80 h-56 rounded-md overflow-hidden bg-black/10 shrink-0">
                        <img src={gallery[activeImgIdx]} alt={stay.name} className="w-full h-full object-cover" />
                        
                        <button 
                          onClick={(e) => handleGallerySlide(stay.id, 'prev', gallery.length, e)}
                          className="absolute top-1/2 left-3 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer border-none outline-none"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={(e) => handleGallerySlide(stay.id, 'next', gallery.length, e)}
                          className="absolute top-1/2 right-3 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer border-none outline-none"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>

                        <span className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded">
                          {activeImgIdx + 1} / {gallery.length}
                        </span>
                      </div>

                      {/* Summary details */}
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <span className="text-[10px] font-bold uppercase text-accent-gold font-header">{stay.type}</span>
                              <h3 className="font-header text-xl font-bold mt-0.5">{stay.name}</h3>
                            </div>
                            
                            <button 
                              onClick={(e) => handleWishlistToggle(stay, e)}
                              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-xs transition-all cursor-pointer ${
                                isSaved ? 'bg-red-500 text-white' : 'bg-neutral-100 text-red-500 dark:bg-neutral-900/60'
                              }`}
                            >
                              {isSaved ? '♥' : '♡'}
                            </button>
                          </div>

                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2.5 leading-relaxed line-clamp-3">
                            {stay.description}
                          </p>

                          {/* Amenities badges */}
                          <div className="flex flex-wrap gap-1.5 mt-4">
                            {stay.amenities.map(amen => (
                              <span key={amen} className="px-2.5 py-1 bg-neutral-100 dark:bg-neutral-900 rounded text-[10px] font-medium text-neutral-600 dark:text-neutral-400">
                                {amen}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4 mt-6">
                          <div className="flex flex-col">
                            <span className="text-neutral-400 text-[10px]">PRICE PER NIGHT</span>
                            <span className="font-header text-lg font-bold">₹{stay.price} <span className="text-xs font-normal text-neutral-400">/ night</span></span>
                          </div>

                          <div className="flex gap-3">
                            <button
                              onClick={() => setExpandedStayId(isExpanded ? null : stay.id)}
                              className="px-4 py-2.5 border border-neutral-200/50 dark:border-neutral-800/50 rounded-md text-xs font-semibold flex items-center gap-1.5 hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                              <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                            </button>
                            <Button variant="primary" className="py-2.5 px-5 text-xs font-semibold" onClick={() => handleBookNow(stay)}>
                              Book Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Details Drawer */}
                    {isExpanded && (
                      <div className="border-t border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-50/50 dark:bg-black/10 p-6 flex flex-col gap-8 animate-fadeIn">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* Host Profile & Calendar */}
                          <div className="flex flex-col gap-6">
                            {/* Host card */}
                            <div className="glass-panel p-5 rounded flex gap-4 items-center border border-neutral-200/20 dark:border-neutral-800/20">
                              <img 
                                src={stay.id.includes('verandaz') ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80"}
                                alt={stay.host}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div>
                                <strong className="block text-sm font-semibold">{stay.host}</strong>
                                <span className="text-[10px] uppercase font-bold text-accent-gold">Superhost • 98% Response Rate</span>
                                <p className="text-[11px] text-neutral-400 mt-1 leading-normal">Welcome to our plantation home. We love introducing guests to estate history, bird paths, and Kodava curries.</p>
                              </div>
                            </div>

                            {/* Booking Date Range Picker & Total calculator */}
                            <div className="glass-panel p-5 rounded border border-neutral-200/20 dark:border-neutral-800/20 flex flex-col gap-4">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5"><Calendar className="w-4 h-4 text-accent-gold" /> Stay Check-in Window</span>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                  <label className="text-[9px] uppercase text-neutral-400">Check-in</label>
                                  <input 
                                    type="date" 
                                    value={checkIn}
                                    onChange={e => setCheckIn(e.target.value)}
                                    className="p-2.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded outline-none text-xs"
                                  />
                                </div>
                                <div className="flex flex-col gap-1">
                                  <label className="text-[9px] uppercase text-neutral-400">Check-out</label>
                                  <input 
                                    type="date" 
                                    value={checkOut}
                                    onChange={e => setCheckOut(e.target.value)}
                                    className="p-2.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded outline-none text-xs"
                                  />
                                </div>
                              </div>

                              <hr className="border-neutral-200/30 dark:border-neutral-800/30" />
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-neutral-400">Total Calculation ({nightsCount} nights):</span>
                                <strong className="text-base text-forest-green dark:text-[#3ed175]">₹{stay.price * nightsCount}</strong>
                              </div>
                            </div>
                          </div>

                          {/* Nearby recommendation vectors */}
                          <div className="flex flex-col gap-5 text-xs">
                            <div className="flex flex-col gap-1.5">
                              <span className="text-neutral-400 font-bold uppercase flex items-center gap-1"><Compass className="w-4 h-4 text-accent-gold" /> Nearby Attractions</span>
                              <div className="flex flex-wrap gap-1.5">
                                {stay.nearbyAttractions.map(att => <span key={att} className="px-2.5 py-1 bg-white/50 dark:bg-black/20 border border-neutral-200/20 rounded">{att}</span>)}
                              </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <span className="text-neutral-400 font-bold uppercase flex items-center gap-1"><Coffee className="w-4 h-4 text-accent-gold" /> Nearby Cafés</span>
                              <div className="flex flex-wrap gap-1.5">
                                {stay.nearbyCafes.map(cafe => <span key={cafe} className="px-2.5 py-1 bg-white/50 dark:bg-black/20 border border-neutral-200/20 rounded">{cafe}</span>)}
                              </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <span className="text-neutral-400 font-bold uppercase flex items-center gap-1"><User className="w-4 h-4 text-accent-gold" /> Nearby Experiences</span>
                              <div className="flex flex-wrap gap-1.5">
                                {stay.nearbyExperiences.map(e => <span key={e} className="px-2.5 py-1 bg-white/50 dark:bg-black/20 border border-neutral-200/20 rounded">{e}</span>)}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Coordinates Map Mockup */}
                        <div className="h-48 rounded overflow-hidden border border-neutral-200/50 dark:border-neutral-800/50 relative bg-neutral-200">
                          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" alt="Mock Map" className="w-full h-full object-cover opacity-60" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/5">
                            <div className="bg-black/85 backdrop-blur-xs text-white p-4 rounded shadow-xl flex items-center gap-3">
                              <MapPin className="w-6 h-6 text-red-500" />
                              <div className="flex flex-col text-left">
                                <strong className="text-xs">{stay.name} Coords</strong>
                                <span className="text-[10px] text-neutral-400">{stay.coordinates.lat}° N, {stay.coordinates.lng}° E</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Guest Reviews list */}
                        {stay.id.includes('verandaz') || stay.id.includes('stay') || stay.id.includes('resort') ? (
                          <div className="border-t border-neutral-200/50 dark:border-neutral-800/50 pt-5">
                            <h4 className="font-header text-sm font-bold mb-4">Traveler Reviews</h4>
                            <div className="flex flex-col gap-3">
                              {[
                                { user: "Rohan S.", text: "Beautiful colonial bungalow! The hosts took us on a personal walk through coffee trees.", rating: 5 },
                                { user: "Elena P.", text: "Peaceful environment, bird noises all morning. Exceptional Pandi curry dinner.", rating: 5 }
                              ].map((rev, rIdx) => (
                                <div key={rIdx} className="p-4 bg-white/70 dark:bg-[#121814]/70 rounded border border-neutral-200/20 dark:border-neutral-800/20 text-xs">
                                  <div className="flex justify-between items-center mb-1">
                                    <strong className="font-semibold text-neutral-700 dark:text-neutral-300">{rev.user}</strong>
                                    <span className="text-accent-gold">{"★".repeat(rev.rating)}</span>
                                  </div>
                                  <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">{rev.text}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

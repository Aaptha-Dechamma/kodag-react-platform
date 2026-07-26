import React, { useState, useEffect } from 'react';
import { Compass, Calendar, Coffee, AlertCircle, Bookmark, Share2, MapPin, Clock, DollarSign, Award, BookOpen, Utensils } from 'lucide-react';
import { PLACES, EXPERIENCES, CULTURE_DIARY } from '../data';
import { Place, Experience } from '../types';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

interface ExploreProps {
  onSavePlace: (placeId: string) => void;
  savedPlaces: string[];
  onNavigate: (view: string) => void;
  onShowToast: (msg: string) => void;
  isLoggedIn: boolean;
  onTriggerAuth: (redirectView: string) => void;
}

export const Explore: React.FC<ExploreProps> = ({
  onSavePlace,
  savedPlaces,
  onNavigate,
  onShowToast,
  isLoggedIn,
  onTriggerAuth
}) => {
  const [activeTab, setActiveTab] = useState<'destinations' | 'experiences' | 'culture'>('destinations');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Selected place for detailed gallery/overview modal
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  // Selected experience for booking modal
  const [bookingExp, setBookingExp] = useState<Experience | null>(null);
  const [bookDate, setBookDate] = useState("2026-10-12");
  const [bookSlot, setBookSlot] = useState("Morning (09:00 AM)");
  const [bookGuests, setBookGuests] = useState(2);

  // Selected culture diary topic
  const [selectedDiary, setSelectedDiary] = useState<typeof CULTURE_DIARY[0] | null>(null);

  useEffect(() => {
    const handleTabChange = (e: Event) => {
      const tabName = (e as CustomEvent).detail;
      if (tabName === 'experiences' || tabName === 'culture') {
        setActiveTab(tabName);
      }
    };
    window.addEventListener('update-explore-tab', handleTabChange);
    return () => window.removeEventListener('update-explore-tab', handleTabChange);
  }, []);

  const handleSaveToggle = (place: Place, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      onShowToast("Authentication required to bookmark spots.");
      onTriggerAuth('explore');
      return;
    }
    onSavePlace(place.id);
    const isSaved = savedPlaces.includes(place.id);
    if (isSaved) {
      onShowToast(`Removed "${place.name}" from saved places.`);
    } else {
      onShowToast(`Saved "${place.name}" to your wishlist!`);
    }
  };

  const handleShare = (place: Place, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`https://kodag.co/explore/place/${place.id}`);
    onShowToast(`Copied share link for "${place.name}" to clipboard!`);
  };

  const handleConfirmExpBooking = () => {
    if (!isLoggedIn) {
      onShowToast("Authentication required to book experiences.");
      onTriggerAuth('explore');
      return;
    }
    onShowToast(`Successfully reserved: "${bookingExp?.name}" for ${bookGuests} travelers on ${bookDate}!`);
    setBookingExp(null);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Discovery Hub</span>
        <h2 className="font-header text-4xl font-bold">Explore Coorg</h2>
        <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">
          Browse cascading waterfalls, rich coffee plantations, authentic cafes, and cultural diaries of Kodagu.
        </p>
      </div>

      {/* Discovery Tabs */}
      <div className="flex justify-center gap-3 mb-10 overflow-x-auto pb-2">
        {[
          { id: 'destinations', label: 'Discover Destinations' },
          { id: 'experiences', label: 'Local Experiences' },
          { id: 'culture', label: 'Cultural Diary' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setSelectedCategory(null);
            }}
            className={`px-6 py-3 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-forest-green dark:bg-[#3ed175] text-white dark:text-[#0a0e0b]'
                : 'bg-white dark:bg-[#121814] text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 border border-neutral-200/50 dark:border-neutral-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'destinations' && (
        <div className="flex flex-col gap-8 animate-fadeInUp">
          {/* Category sub-filters */}
          <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
            {[
              { id: 'All', label: 'All Categories' },
              { id: 'waterfalls', label: '🌊 Waterfalls' },
              { id: 'viewpoints', label: '⛰️ Viewpoints' },
              { id: 'coffee-estates', label: '☕ Coffee Estates' },
              { id: 'wildlife', label: '🐘 Wildlife' },
              { id: 'heritage', label: '🏛️ Heritage' },
              { id: 'temples', label: '🕉️ Temples' },
              { id: 'museums', label: '🖼️ Museums' },
              { id: 'scenic-drives', label: '🚗 Scenic Drives' },
              { id: 'hidden-gems', label: '💎 Hidden Gems' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id === 'All' ? null : cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  (cat.id === 'All' && !selectedCategory) || selectedCategory === cat.id
                    ? 'bg-forest-green dark:bg-[#3ed175] border-forest-green dark:border-[#3ed175] text-white dark:text-[#0a0e0b]'
                    : 'bg-white dark:bg-[#121814] border-neutral-200/50 dark:border-neutral-800/50 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLACES.filter(p => !selectedCategory || p.category === selectedCategory).map(place => {
              const isSaved = savedPlaces.includes(place.id);
              return (
                <div 
                  key={place.id} 
                  onClick={() => {
                    setSelectedPlace(place);
                    setActiveGalleryIdx(0);
                  }}
                  className="glass-card rounded-lg overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img src={place.img} alt={place.name} className="w-full h-full object-cover" />
                    
                    <div className="absolute top-4 right-4 flex gap-2">
                      <button
                        onClick={(e) => handleSaveToggle(place, e)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 transform hover:scale-110 cursor-pointer ${
                          isSaved ? 'bg-red-500 text-white' : 'bg-white/80 text-red-500 backdrop-blur-xs'
                        }`}
                      >
                        {isSaved ? '♥' : '♡'}
                      </button>
                      <button
                        onClick={(e) => handleShare(place, e)}
                        className="w-9 h-9 rounded-full bg-white/80 text-neutral-700 backdrop-blur-xs flex items-center justify-center shadow-md transition-all duration-300 transform hover:scale-110 cursor-pointer"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-full uppercase">
                      {place.category.replace('-', ' ')}
                    </span>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-header text-xl font-bold mb-2">{place.name}</h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed line-clamp-2">{place.description}</p>
                    </div>

                    <div className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-400">
                      <div>🎟️ <span className="font-semibold text-neutral-600 dark:text-neutral-300">Fee:</span> {place.entryFee}</div>
                      <div>⏱️ <span className="font-semibold text-neutral-600 dark:text-neutral-300">Hours:</span> {place.openingHours}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'experiences' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fadeInUp">
          {EXPERIENCES.map(exp => (
            <div key={exp.id} className="glass-card rounded-lg overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="h-56 overflow-hidden">
                <img src={exp.img} alt={exp.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">{exp.category}</span>
                  <h3 className="font-header text-xl font-bold mt-1 mb-2">{exp.name}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{exp.description}</p>
                </div>

                <div className="mt-6 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400">⏱ Duration: {exp.duration}</span>
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">₹{exp.price} onwards</span>
                  </div>

                  <button 
                    onClick={() => setBookingExp(exp)}
                    className="w-full text-center text-xs font-semibold bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] py-2.5 rounded-md transition-all cursor-pointer"
                  >
                    Book Experience
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'culture' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeInUp">
          {CULTURE_DIARY.map(topic => (
            <div 
              key={topic.id} 
              onClick={() => setSelectedDiary(topic)}
              className="glass-card rounded-lg overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="h-48 overflow-hidden">
                <img src={topic.img} alt={topic.title} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">{topic.category}</span>
                  <h3 className="font-header text-lg font-bold mt-1 mb-2">{topic.title}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-3">{topic.content}</p>
                </div>

                <span className="text-xs font-bold text-forest-green dark:text-[#3ed175] mt-4 inline-flex items-center gap-1">
                  Read Journal <BookOpen className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Place Details Modal */}
      <Modal
        isOpen={selectedPlace !== null}
        onClose={() => setSelectedPlace(null)}
        title={selectedPlace ? selectedPlace.name : ""}
      >
        {selectedPlace && (
          <div className="flex flex-col gap-6 text-sm text-neutral-800 dark:text-neutral-200">
            {/* Gallery slideshow */}
            <div className="relative h-64 rounded-md overflow-hidden bg-black/10">
              <img 
                src={selectedPlace.gallery[activeGalleryIdx]} 
                alt={`${selectedPlace.name} view`} 
                className="w-full h-full object-cover"
              />
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {selectedPlace.gallery.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveGalleryIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${activeGalleryIdx === idx ? 'bg-white scale-125' : 'bg-white/40'}`}
                  />
                ))}
              </div>
            </div>

            {/* Overview */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent-gold mb-2">Overview</h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{selectedPlace.description}</p>
            </div>

            {/* Stats Block */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-neutral-100/50 dark:bg-black/25 rounded-md border border-neutral-200/20 dark:border-neutral-800/20 text-xs">
              <div className="flex flex-col gap-0.5">
                <span className="text-neutral-400 text-[10px] uppercase font-bold flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-accent-gold" /> Entry Fee</span>
                <span className="font-semibold">{selectedPlace.entryFee}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-neutral-400 text-[10px] uppercase font-bold flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-accent-gold" /> Hours</span>
                <span className="font-semibold">{selectedPlace.openingHours}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-neutral-400 text-[10px] uppercase font-bold flex items-center gap-1"><Award className="w-3.5 h-3.5 text-accent-gold" /> Best Season</span>
                <span className="font-semibold">{selectedPlace.bestTimeToVisit}</span>
              </div>
            </div>

            {/* Travel Tips */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent-gold mb-2">Local Travel Tips</h4>
              <ul className="list-disc pl-5 text-xs text-neutral-500 dark:text-neutral-400 flex flex-col gap-1 leading-relaxed">
                {selectedPlace.travelTips.map((tip, i) => <li key={i}>{tip}</li>)}
              </ul>
            </div>

            {/* Nearby Recs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex flex-col gap-1.5">
                <span className="text-neutral-400 text-[10px] uppercase font-bold flex items-center gap-1"><Coffee className="w-3.5 h-3.5 text-accent-gold" /> Nearby Cafés</span>
                <div className="flex flex-wrap gap-1">
                  {selectedPlace.nearbyCafes.map(cafe => <span key={cafe} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 rounded text-[10px]">{cafe}</span>)}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-neutral-400 text-[10px] uppercase font-bold flex items-center gap-1"><Utensils className="w-3.5 h-3.5 text-accent-gold" /> Nearby Dining</span>
                <div className="flex flex-wrap gap-1">
                  {selectedPlace.nearbyRestaurants.map(r => <span key={r} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 rounded text-[10px]">{r}</span>)}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-neutral-400 text-[10px] uppercase font-bold flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-accent-gold" /> Attractions</span>
                <div className="flex flex-wrap gap-1">
                  {selectedPlace.nearbyAttractions.map(a => <span key={a} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 rounded text-[10px]">{a}</span>)}
                </div>
              </div>
            </div>

            {/* Mock Map */}
            <div className="h-44 rounded-md overflow-hidden border border-neutral-200/50 dark:border-neutral-800/50 relative bg-neutral-200">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80" 
                alt="Map View" 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                <div className="bg-black/80 backdrop-blur-xs text-white text-[10px] p-3 rounded-md shadow-lg flex flex-col items-center gap-1">
                  <strong>🌐 Interactive Map View</strong>
                  <span className="text-[9px] text-neutral-400">{selectedPlace.coordinates.lat}° N, {selectedPlace.coordinates.lng}° E</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <Button variant="secondary" onClick={() => setSelectedPlace(null)}>Close</Button>
              <Button 
                variant="primary" 
                onClick={(e) => {
                  handleSaveToggle(selectedPlace, e);
                  setSelectedPlace(null);
                }}
              >
                {savedPlaces.includes(selectedPlace.id) ? '♥ Bookmarked' : '♡ Save Destination'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Experience Booking Modal */}
      <Modal
        isOpen={bookingExp !== null}
        onClose={() => setBookingExp(null)}
        title={bookingExp ? `Book: ${bookingExp.name}` : ""}
      >
        {bookingExp && (
          <div className="flex flex-col gap-5 text-sm text-neutral-800 dark:text-neutral-200">
            <p className="text-xs text-neutral-500">{bookingExp.description}</p>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Select Date</label>
              <input 
                type="date" 
                value={bookDate}
                onChange={e => setBookDate(e.target.value)}
                className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Select Time Slot</label>
              <select 
                value={bookSlot}
                onChange={e => setBookSlot(e.target.value)}
                className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
              >
                <option>Morning (09:00 AM)</option>
                <option>Afternoon (01:30 PM)</option>
                <option>Evening (05:00 PM)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Travelers Count</label>
              <input 
                type="number" 
                min="1" 
                max="10"
                value={bookGuests}
                onChange={e => setBookGuests(parseInt(e.target.value) || 1)}
                className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
              />
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-400 uppercase">Estimated Total</span>
                <span className="font-header text-lg font-bold">₹{bookingExp.price * bookGuests}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setBookingExp(null)}>Cancel</Button>
                <Button variant="primary" onClick={handleConfirmExpBooking}>Confirm Booking</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Culture Topic Editorial Modal */}
      <Modal
        isOpen={selectedDiary !== null}
        onClose={() => setSelectedDiary(null)}
        title={selectedDiary ? selectedDiary.title : ""}
      >
        {selectedDiary && (
          <div className="flex flex-col gap-6 text-sm text-neutral-800 dark:text-neutral-200">
            <div className="h-64 rounded-md overflow-hidden bg-black/10">
              <img src={selectedDiary.img} alt={selectedDiary.title} className="w-full h-full object-cover" />
            </div>

            <span className="text-xs uppercase font-bold text-accent-gold tracking-widest">{selectedDiary.category}</span>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
              {selectedDiary.content}
            </p>

            <div className="flex justify-end pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <Button variant="secondary" onClick={() => setSelectedDiary(null)}>Close Journal</Button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

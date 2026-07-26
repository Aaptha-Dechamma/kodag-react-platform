import React, { useState } from 'react';
import { CalendarRange, Compass, Edit3, CloudRain, Sun, MapPin, Coffee, Utensils, Info } from 'lucide-react';
import { Trip, ItineraryDay } from '../types';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

interface ItineraryProps {
  currentTrip: Trip | null;
  onUpdateItinerary: (itinerary: ItineraryDay[]) => void;
  onStartTrip: () => void;
  onNavigate: (view: string) => void;
  isLoggedIn: boolean;
  onTriggerAuth: (redirectView: string) => void;
}

export const Itinerary: React.FC<ItineraryProps> = ({
  currentTrip,
  onUpdateItinerary,
  onStartTrip,
  onNavigate,
  isLoggedIn,
  onTriggerAuth
}) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<ItineraryDay | null>(null);

  if (!currentTrip || !currentTrip.itinerary) {
    return (
      <div className="max-w-7xl w-full mx-auto px-6 py-20 text-center flex flex-col items-center justify-center gap-6">
        <CalendarRange className="w-16 h-16 text-neutral-400" />
        <h2 className="font-header text-3xl font-bold">No Active Itinerary</h2>
        <p className="text-sm text-neutral-500 max-w-md">Please complete your trip details and choose a stay first to compile your route guides.</p>
        <Button variant="primary" onClick={() => onNavigate('plan')}>Plan a New Journey</Button>
      </div>
    );
  }

  // ONLY regenerate the selected day index 'idx' based on weather swap
  const handleWeatherToggle = (idx: number) => {
    const itinerary = [...currentTrip.itinerary!];
    const day = itinerary[idx];
    const isRainy = !day.isRainy;

    if (isRainy) {
      // Regenerate ONLY day 'idx' for Rainy Canopy Route
      itinerary[idx] = {
        day: day.day,
        title: `Rainy Canopy Route`,
        isRainy: true,
        weather: "Heavy Rain & Mist, 18°C",
        morning: {
          time: "09:30 AM",
          title: "Civet Brew Cupping at Ainmane Café",
          desc: "Warm up with a vintage estate pour-over and freshly-baked almond pastries while watching rain patter on the roof."
        },
        afternoon: {
          time: "01:30 PM",
          title: "School Thota Indoor Spice Tour",
          desc: "A brief tour under canopy cover. Learn the heritage of cardamom, vanilla, and pepper harvesting."
        },
        evening: {
          time: "05:30 PM",
          title: "Coorg Heritage Museum (Madikeri)",
          desc: "Browse century-old weapons, traditional attire, and portraits of martial heroes."
        },
        restaurants: ["Tiger Tiger Restaurant (Indoors)", "Raintree Dine"],
        nearbyCafes: ["Ainmane Cafe", "Coffee Cup Madikeri"],
        nearbyAttractions: ["Madikeri Fort", "Raja's Tomb"],
        cost: "₹1,200",
        distance: "12 km",
        travelTime: "25 mins",
        parking: "Secure paved parking available at museum & cafe",
        restrooms: "Available at all stops",
        fuel: "HP Petrol Station, Madikeri Center"
      };
    } else {
      // Regenerate ONLY day 'idx' for Sunny Meadows Route
      itinerary[idx] = {
        day: day.day,
        title: `Valleys & Outdoor Walks`,
        isRainy: false,
        weather: "Sunny skies, 23°C",
        morning: {
          time: "08:00 AM",
          title: "Kabbe Hills Ridge Drive",
          desc: "Take a scenic drive to Kabbe Hills and walk the grassy ridges, enjoying views stretching into Kerala."
        },
        afternoon: {
          time: "01:00 PM",
          title: "Chelavara Falls Splash",
          desc: "Witness the magnificent waters rushing down. Take stunning photos from the safe viewing decks."
        },
        evening: {
          time: "05:30 PM",
          title: "Sunset Coffee at Fifth Gen Coffee",
          desc: "Sip an iced cold brew at this container cafe, sitting outdoors in the cooling breeze."
        },
        restaurants: ["Coorg Cuisine (Virajpet)", "Town Food Court"],
        nearbyCafes: ["Fifth Gen Cafe Container", "Nisargadhama Brews"],
        nearbyAttractions: ["Tadiandamol Peak", "Nagarhole Park"],
        cost: "₹950",
        distance: "32 km",
        travelTime: "50 mins",
        parking: "Roadside viewpoints spaces",
        restrooms: "Only available at cafes",
        fuel: "Indian Oil Pump, Virajpet road"
      };
    }

    onUpdateItinerary(itinerary);
  };

  const openEditModal = (idx: number) => {
    setEditingIndex(idx);
    setEditForm(JSON.parse(JSON.stringify(currentTrip.itinerary![idx])));
  };

  // Saves changes to ONLY the selected day card
  const saveEdit = () => {
    if (editingIndex !== null && editForm) {
      const itinerary = [...currentTrip.itinerary!];
      itinerary[editingIndex] = editForm;
      onUpdateItinerary(itinerary);
      setEditingIndex(null);
      setEditForm(null);
    }
  };

  const handleStartTripClicked = () => {
    if (!isLoggedIn) {
      onTriggerAuth('itinerary');
      return;
    }
    onStartTrip();
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">AI Personalized Itinerary</span>
        <h2 className="font-header text-4xl font-bold">Your Custom Coorg Itinerary</h2>
        <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">
          Each day operates independently. Toggle weather forecasts or edit entries to adapt daily recommendations instantly.
        </p>
      </div>

      {/* Action Strip */}
      <div className="glass-panel p-6 sm:p-8 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-6 mb-12 animate-fadeInUp">
        <div>
          <h3 className="font-header text-xl sm:text-2xl font-bold">{currentTrip.daysCount} Days in Misty Coorg</h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Stay: <strong>{currentTrip.selectedStay?.name}</strong> • Travel Mode: <strong>{currentTrip.transport}</strong>
          </p>
        </div>
        <div className="flex gap-4 w-full sm:w-auto">
          <Button variant="secondary" onClick={() => onNavigate('collaborate')} className="flex-1 sm:flex-initial">
            🤝 Collaborate
          </Button>
          <Button variant="primary" onClick={handleStartTripClicked} className="flex-1 sm:flex-initial" icon={<Compass />}>
            Start Trip
          </Button>
        </div>
      </div>

      {/* Days Grid */}
      <div className="flex flex-col gap-10">
        {currentTrip.itinerary.map((day, idx) => (
          <div key={day.day} className="glass-panel p-6 sm:p-8 rounded-lg flex flex-col gap-6 animate-fadeInUp shadow-sm hover:shadow-md transition-all duration-350">
            
            {/* Day Header */}
            <div className="flex justify-between items-start border-b border-neutral-200/50 dark:border-neutral-800/50 pb-5">
              <div>
                <span className="text-xs uppercase font-bold text-accent-gold font-header">Day {day.day}</span>
                <h3 className="font-header text-2xl font-bold mt-1">{day.title}</h3>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleWeatherToggle(idx)}
                  className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900/50 hover:bg-neutral-200/50 rounded-full text-xs font-semibold tracking-wider flex items-center gap-1.5 transition-all cursor-pointer border border-neutral-200/20 dark:border-neutral-800/20"
                >
                  {day.isRainy ? <CloudRain className="w-3.5 h-3.5 text-blue-400" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                  <span>{day.isRainy ? '🌧️ Rainy Route' : '☀️ Sunny Route'}</span>
                  <span className="text-[10px] text-neutral-400">(Toggle)</span>
                </button>
                <button
                  onClick={() => openEditModal(idx)}
                  className="p-2 border border-neutral-200/50 dark:border-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-md transition-all cursor-pointer"
                  title="Edit schedule details"
                >
                  <Edit3 className="w-4 h-4 text-neutral-500" />
                </button>
              </div>
            </div>

            {/* Slots Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { time: day.morning.time, slot: 'Morning', val: day.morning },
                { time: day.afternoon.time, slot: 'Afternoon', val: day.afternoon },
                { time: day.evening.time, slot: 'Evening', val: day.evening }
              ].map(s => (
                <div key={s.slot} className="p-5 bg-neutral-100/50 dark:bg-neutral-900/40 border-l-4 border-forest-green dark:border-[#3ed175] rounded-md">
                  <span className="text-[10px] uppercase font-bold text-accent-gold font-header">{s.time} - {s.slot}</span>
                  <h4 className="font-header text-base font-bold mt-1 mb-2">{s.val.title}</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{s.val.desc}</p>
                </div>
              ))}
            </div>

            {/* Restaurants, Cafes & Attractions grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex flex-col gap-1.5 text-xs">
                <span className="text-neutral-400 font-bold uppercase tracking-wider flex items-center gap-1"><Utensils className="w-3.5 h-3.5 text-accent-gold" /> Restaurants</span>
                <div className="flex flex-wrap gap-1">
                  {day.restaurants.map(r => <span key={r} className="px-2.5 py-1 bg-neutral-100/50 dark:bg-neutral-900/60 rounded">{r}</span>)}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <span className="text-neutral-400 font-bold uppercase tracking-wider flex items-center gap-1"><Coffee className="w-3.5 h-3.5 text-accent-gold" /> Nearby Cafés</span>
                <div className="flex flex-wrap gap-1">
                  {day.nearbyCafes.map(c => <span key={c} className="px-2.5 py-1 bg-neutral-100/50 dark:bg-neutral-900/60 rounded">{c}</span>)}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <span className="text-neutral-400 font-bold uppercase tracking-wider flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-accent-gold" /> Attractions</span>
                <div className="flex flex-wrap gap-1">
                  {day.nearbyAttractions.map(a => <span key={a} className="px-2.5 py-1 bg-neutral-100/50 dark:bg-neutral-900/60 rounded">{a}</span>)}
                </div>
              </div>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-neutral-100/30 dark:bg-black/10 p-5 rounded-md border border-neutral-200/10 dark:border-neutral-800/10">
              <div className="flex flex-col text-xs">
                <span className="text-[10px] uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">Estimated Budget</span>
                <span className="text-sm font-bold mt-0.5">{day.cost}</span>
              </div>
              <div className="flex flex-col text-xs">
                <span className="text-[10px] uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">Driving Distance</span>
                <span className="text-sm font-bold mt-0.5">{day.distance}</span>
              </div>
              <div className="flex flex-col text-xs">
                <span className="text-[10px] uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">Drive Time</span>
                <span className="text-sm font-bold mt-0.5">{day.travelTime}</span>
              </div>
              <div className="flex flex-col text-xs">
                <span className="text-[10px] uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">Forecast</span>
                <span className={`text-sm font-bold mt-0.5 ${day.isRainy ? 'text-blue-400' : 'text-amber-500'}`}>{day.weather}</span>
              </div>
            </div>

            {/* Facilities & packing strip */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50 text-xs text-neutral-500 dark:text-neutral-400">
              <div>🚗 Parking: <span className="font-semibold text-neutral-700 dark:text-neutral-300">{day.parking}</span></div>
              <div>🚾 Restrooms: <span className="font-semibold text-neutral-700 dark:text-neutral-300">{day.restrooms}</span></div>
              <div>⛽ Petrol/EV: <span className="font-semibold text-neutral-700 dark:text-neutral-300">{day.fuel}</span></div>
              <div className="sm:ml-auto flex items-center gap-1 text-[11px] font-semibold text-accent-gold">
                <Info className="w-3.5 h-3.5" />
                <span>Packing: {day.isRainy ? 'Umbrella, rain jacket, leech protection' : 'Trekking shoes, sun glasses, water flask'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal (Edits ONLY the editingIndex day) */}
      <Modal 
        isOpen={editingIndex !== null} 
        onClose={() => setEditingIndex(null)}
        title={`Edit Day ${editForm ? editForm.day : ''} Schedule`}
      >
        {editForm && (
          <div className="flex flex-col gap-5 text-neutral-800 dark:text-neutral-200 text-xs max-h-[70vh] overflow-y-auto pr-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Day Theme Title</label>
              <input 
                type="text" 
                value={editForm.title} 
                onChange={e => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs text-neutral-800 dark:text-neutral-100"
              />
            </div>
            
            {['morning', 'afternoon', 'evening'].map(slotKey => {
              const typedSlotKey = slotKey as 'morning' | 'afternoon' | 'evening';
              const slot = editForm[typedSlotKey];
              return (
                <div key={slotKey} className="border-t border-neutral-200/30 dark:border-neutral-800/30 pt-4 mt-2">
                  <h4 className="text-[10px] uppercase font-bold text-accent-gold mb-3">{slotKey} Schedule</h4>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-neutral-500">Activity Title</label>
                      <input 
                        type="text" 
                        value={slot.title} 
                        onChange={e => {
                          const updated = { ...editForm };
                          updated[typedSlotKey].title = e.target.value;
                          setEditForm(updated);
                        }}
                        className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs text-neutral-800 dark:text-neutral-100"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-neutral-500">Description</label>
                      <textarea 
                        value={slot.desc} 
                        onChange={e => {
                          const updated = { ...editForm };
                          updated[typedSlotKey].desc = e.target.value;
                          setEditForm(updated);
                        }}
                        style={{ height: '60px', resize: 'none' }}
                        className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs text-neutral-800 dark:text-neutral-100"
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="border-t border-neutral-200/30 dark:border-neutral-800/30 pt-4 mt-2 flex flex-col gap-4">
              <h4 className="text-[10px] uppercase font-bold text-accent-gold">Metadata Settings</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-neutral-500">Cost/Budget</label>
                  <input 
                    type="text" 
                    value={editForm.cost} 
                    onChange={e => setEditForm({ ...editForm, cost: e.target.value })}
                    className="p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-neutral-500">Distance</label>
                  <input 
                    type="text" 
                    value={editForm.distance} 
                    onChange={e => setEditForm({ ...editForm, distance: e.target.value })}
                    className="p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-5 mt-4">
              <Button variant="secondary" onClick={() => setEditingIndex(null)}>Cancel</Button>
              <Button variant="primary" onClick={saveEdit}>Save Changes</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { Compass, CloudRain, ShieldAlert, Send, Eye, EyeOff, Phone, HelpCircle } from 'lucide-react';
import { Trip } from '../types';
import { Button } from '../components/Button';

interface CompanionProps {
  currentTrip: Trip | null;
  onEndTrip: () => void;
  onNavigate: (view: string) => void;
}

export const Companion: React.FC<CompanionProps> = ({
  currentTrip,
  onEndTrip,
  onNavigate
}) => {
  // Map layers states (10 categories)
  const [layers, setLayers] = useState({
    restaurants: false,
    cafes: true,
    hotels: false,
    gems: true,
    viewpoints: true,
    parking: false,
    fuel: false,
    hospitals: false,
    atms: false,
    pharmacies: false
  });

  // Modular AI Local Guide Visibility state
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [chat, setChat] = useState([
    { speaker: "guide", text: "Welcome to Coorg! I am your AI Local Guide. Ask me anything about roads, rainfall, or local delicacies." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  if (!currentTrip || !currentTrip.itinerary) {
    return (
      <div className="max-w-7xl w-full mx-auto px-6 py-20 text-center flex flex-col items-center justify-center gap-6 animate-fadeIn">
        <Compass className="w-16 h-16 text-neutral-400" />
        <h2 className="font-header text-3xl font-bold">No Active Journey</h2>
        <p className="text-sm text-neutral-500 max-w-md">Start your personal itinerary first to activate the live companion HUD.</p>
        <Button variant="primary" onClick={() => onNavigate('itinerary')}>Open Itinerary</Button>
      </div>
    );
  }

  const toggleLayer = (layer: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  const handleAskGuide = () => {
    if (!chatInput.trim()) return;
    const text = chatInput;
    setChat(prev => [...prev, { speaker: "user", text }]);
    setChatInput("");

    let reply = "I'm checking local records. I suggest connecting with your homestay host who knows the plantation trails best.";
    const lower = text.toLowerCase();

    if (lower.includes('eat') || lower.includes('food') || lower.includes('restaurant')) {
      reply = "For authentic Kodava cuisine, try the Pandi Curry and Kadambuttu cooked at your homestay. For cafe bites, Ainmane Café in town serves signature Kaapi blends.";
    } else if (lower.includes('hidden') || lower.includes('places') || lower.includes('gems')) {
      reply = "Chiklihole Reservoir has a gorgeous circular layout and is rarely crowded. Kabbe Hills is also fantastic for sunset views without tourists.";
    } else if (lower.includes('plantation') || lower.includes('coffee')) {
      reply = "Misty Woods Cottages and Victorian Verandaz are built on operating coffee plantations. Ask your hosts for an afternoon estate walk.";
    } else if (lower.includes('sunset')) {
      reply = "Today's sunset will be visible around 6:10 PM. The best spots are Raja's Seat (scenic garden) or Kabbe Hills (high-altitude ridge view).";
    } else if (lower.includes('rain') || lower.includes('mandalpatti')) {
      reply = "It is currently foggy and drizzling slightly near Mandalpatti. Jeeps are still running, but bring heavy windbreakers!";
    }

    setTimeout(() => {
      setChat(prev => [...prev, { speaker: "guide", text: reply }]);
    }, 1000);
  };

  // Compile pins based on checked boxes (10 categories)
  const markers = [];
  if (layers.cafes) {
    markers.push(
      { top: "35%", left: "42%", label: "The Wheel Café", icon: "☕", color: "bg-[#8d5b4c]" },
      { top: "45%", left: "60%", label: "Ainmane Café", icon: "☕", color: "bg-[#8d5b4c]" }
    );
  }
  if (layers.restaurants) {
    markers.push(
      { top: "40%", left: "55%", label: "Tiger Tiger Restaurant", icon: "🍲", color: "bg-orange-500" },
      { top: "52%", left: "48%", label: "Coorg Cuisine", icon: "🍲", color: "bg-orange-500" }
    );
  }
  if (layers.hotels) {
    markers.push(
      { top: "30%", left: "45%", label: "School Thota Bungalow", icon: "🏨", color: "bg-purple-600" }
    );
  }
  if (layers.gems) {
    markers.push(
      { top: "25%", left: "50%", label: "Chiklihole Reservoir", icon: "💎", color: "bg-cyan-500" }
    );
  }
  if (layers.viewpoints) {
    markers.push(
      { top: "20%", left: "30%", label: "Abbey Falls Viewpoint", icon: "🌅", color: "bg-emerald-500" },
      { top: "60%", left: "50%", label: "Raja's Seat Sunset Point", icon: "🌅", color: "bg-emerald-500" }
    );
  }
  if (layers.parking) {
    markers.push(
      { top: "38%", left: "41%", label: "Paved Parking Lot", icon: "🅿️", color: "bg-blue-600" }
    );
  }
  if (layers.fuel) {
    markers.push(
      { top: "50%", left: "35%", label: "HP Petrol Station", icon: "⛽", color: "bg-red-500" }
    );
  }
  if (layers.hospitals) {
    markers.push(
      { top: "47%", left: "52%", label: "Coorg District Hospital", icon: "🏥", color: "bg-emerald-600" }
    );
  }
  if (layers.atms) {
    markers.push(
      { top: "49%", left: "58%", label: "SBI ATM Counter", icon: "💵", color: "bg-blue-600" }
    );
  }
  if (layers.pharmacies) {
    markers.push(
      { top: "46%", left: "54%", label: "City Pharmacy 24h", icon: "💊", color: "bg-emerald-600" }
    );
  }

  const isRainy = currentTrip.itinerary && currentTrip.itinerary[0]?.isRainy;

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      
      {/* HUD Header Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { lbl: "Today's Segment", val: currentTrip.itinerary[0]?.title || "Madikeri Valley" },
          { lbl: "Odometer Covered", val: "34 km" },
          { lbl: "Budget Remaining", val: "₹4,200" },
          { lbl: "Weather Status", val: isRainy ? "18°C 🌧️ Rainy" : "23°C ☀️ Sunny" }
        ].map(s => (
          <div key={s.lbl} className="glass-panel p-5 rounded-lg flex flex-col gap-1 animate-fadeInUp shadow-xs">
            <span className="text-[10px] uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">{s.lbl}</span>
            <span className="font-header text-base sm:text-lg font-bold truncate">{s.val}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Panel (Map & Layers selector) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Simulated Map View */}
          <div className="relative h-[500px] rounded-lg overflow-hidden border border-neutral-200/50 dark:border-neutral-800/50 shadow-lg animate-fadeInUp">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" 
              alt="Live Route Map"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>

            {/* Checkbox Layers box */}
            <div className="absolute top-4 left-4 p-4 rounded-lg glass-panel max-w-[200px] shadow-lg flex flex-col gap-2 z-10">
              <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Map Layers</span>
              
              <div className="grid grid-cols-1 gap-1.5 text-[11px] text-neutral-700 dark:text-neutral-300">
                {[
                  { key: 'cafes', label: '☕ Cafés' },
                  { key: 'restaurants', label: '🍲 Restaurants' },
                  { key: 'hotels', label: '🏨 Hotels/Stays' },
                  { key: 'gems', label: '💎 Hidden Gems' },
                  { key: 'viewpoints', label: '🌅 Viewpoints' },
                  { key: 'parking', label: '🅿️ Parking' },
                  { key: 'fuel', label: '⛽ Fuel Stations' },
                  { key: 'hospitals', label: '🏥 Hospitals' },
                  { key: 'atms', label: '💵 ATMs' },
                  { key: 'pharmacies', label: '💊 Pharmacies' }
                ].map(item => (
                  <label key={item.key} className="flex items-center gap-2 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={layers[item.key as keyof typeof layers]} 
                      onChange={() => toggleLayer(item.key as any)}
                      className="w-3.5 h-3.5 accent-forest-green cursor-pointer"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Render Pins dynamically */}
            {markers.map(m => (
              <div key={m.label} className="group absolute cursor-pointer z-50 transform -translate-x-1/2 -translate-y-1/2" style={{ top: m.top, left: m.left }}>
                <div className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shadow-lg ${m.color}`}>
                  <span className="text-white text-xs select-none">{m.icon}</span>
                </div>
                <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  {m.label}
                </div>
              </div>
            ))}

            {/* Current Position Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 animate-bounce">
              <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </div>
              <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap uppercase tracking-wider">
                Current Location
              </div>
            </div>
          </div>

          {/* End Trip Action */}
          <div className="flex justify-end animate-fadeInUp">
            <button 
              onClick={onEndTrip}
              className="px-6 py-3.5 rounded-md font-header font-bold text-xs tracking-wider border border-red-500/20 text-red-500 hover:bg-red-500/5 transition-all transform active:scale-95 cursor-pointer"
            >
              🛑 END JOURNEY & ARCHIVE MEMORIES
            </button>
          </div>
        </div>

        {/* Sidebar Panel (Plan, Emergencies, road conditions, modular Guide) */}
        <div className="flex flex-col gap-8 animate-fadeInUp text-xs">
          
          {/* Today's schedule blocks */}
          <div className="glass-panel p-6 rounded-lg flex flex-col gap-4">
            <h3 className="font-header font-bold text-base text-forest-green dark:text-[#3ed175]">Today's Plan</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: "Morning", val: currentTrip.itinerary[0]?.morning },
                { label: "Afternoon", val: currentTrip.itinerary[0]?.afternoon },
                { label: "Evening", val: currentTrip.itinerary[0]?.evening }
              ].map(slot => (
                <div key={slot.label} className="p-3 bg-neutral-100/50 dark:bg-neutral-900/40 rounded border-l-3 border-accent-gold">
                  <strong className="block font-header text-[10px] text-accent-gold uppercase">{slot.label} • {slot.val?.time}</strong>
                  <span className="font-semibold text-neutral-800 dark:text-neutral-200 block mt-0.5">{slot.val?.title}</span>
                  <span className="text-[11px] text-neutral-400 block mt-1">{slot.val?.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Emergencies directory */}
          <div className="glass-panel p-6 rounded-lg flex flex-col gap-3.5">
            <h3 className="font-header font-bold text-base flex items-center gap-1.5 text-red-500"><Phone className="w-4.5 h-4.5" /> Emergency Contacts</h3>
            <hr className="border-neutral-200/30 dark:border-neutral-800/30" />
            <div className="flex flex-col gap-3 font-semibold text-neutral-700 dark:text-neutral-300">
              <div className="flex justify-between"><span>🚔 Local Police:</span><span className="font-mono text-red-500">+91 82722 28433</span></div>
              <div className="flex justify-between"><span>🚑 District Hospital:</span><span className="font-mono text-red-500">+91 82722 22444</span></div>
              <div className="flex justify-between"><span>🌲 Forest Rescue:</span><span className="font-mono text-red-500">+91 82722 23355</span></div>
              <div className="flex justify-between"><span>ℹ️ Tourist Support:</span><span className="font-mono text-red-500">1800-425-4234</span></div>
            </div>
          </div>

          {/* Road conditions & Alerts */}
          <div className="glass-panel p-6 rounded-lg flex flex-col gap-4">
            <div className="flex items-center gap-2 text-accent-gold">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="font-header font-bold text-base">Road & Weather Alerts</h3>
            </div>
            <div className="flex flex-col gap-3 text-neutral-500 dark:text-neutral-400">
              {isRainy ? (
                <>
                  <div className="p-3 bg-neutral-100/50 dark:bg-neutral-900/50 rounded border-l-3 border-accent-gold">
                    ⚠️ Road safety: Winding roads near Kakkabe are slippery. Maintain moderate speeds.
                  </div>
                  <div className="p-3 bg-neutral-100/50 dark:bg-neutral-900/50 rounded border-l-3 border-accent-gold">
                    🌧️ Leech warning: Chelavara falls paths have high leech activity. Apply salt or use leech socks.
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 bg-neutral-100/50 dark:bg-neutral-900/50 rounded border-l-3 border-accent-gold">
                    ☀️ Clear skies: Ideal visibility for jeep safaris to Mandalpatti.
                  </div>
                  <div className="p-3 bg-neutral-100/50 dark:bg-neutral-900/50 rounded border-l-3 border-accent-gold">
                    🚗 Traffic alert: Winding checkpoint entry near Abbey Falls has mild congestion.
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MODULAR AI Local Guide Floating Collapsible Tray */}
      <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end gap-3.5">
        
        {/* Chat box container */}
        {isGuideOpen && (
          <div className="w-80 h-[380px] glass-panel rounded-lg shadow-2xl flex flex-col justify-between overflow-hidden animate-fadeIn text-xs border border-neutral-200/50 dark:border-neutral-800/50">
            <div className="p-4 bg-forest-green text-white dark:bg-[#3ed175] dark:text-[#0a0e0b] flex justify-between items-center font-semibold">
              <span>💬 AI Local Guide</span>
              <button onClick={() => setIsGuideOpen(false)} className="text-white hover:text-neutral-200 dark:text-[#0a0e0b]">✕</button>
            </div>
            
            <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3 leading-relaxed">
              {chat.map((msg, i) => (
                <div key={i} className={`flex flex-col gap-0.5 max-w-[85%] ${msg.speaker === 'user' ? 'self-end' : 'self-start'}`}>
                  <span className="text-[9px] text-neutral-400 font-semibold">{msg.speaker === 'user' ? 'You' : 'Guide'}</span>
                  <div className={`p-2.5 rounded-lg ${
                    msg.speaker === 'user' 
                      ? 'bg-forest-green text-white rounded-br-none dark:bg-[#3ed175] dark:text-[#0a0e0b]' 
                      : 'bg-neutral-100 dark:bg-neutral-900/60 text-neutral-800 dark:text-neutral-200 rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="p-3 border-t border-neutral-200/50 dark:border-neutral-800/50 flex gap-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAskGuide()}
                className="flex-grow p-2 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded outline-none text-xs"
                placeholder="Ask route or food tips..."
              />
              <button 
                onClick={handleAskGuide}
                className="p-2 bg-forest-green text-white dark:bg-[#3ed175] dark:text-[#0a0e0b] rounded transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Floating toggle button */}
        <button 
          onClick={() => setIsGuideOpen(!isGuideOpen)}
          className="w-12 h-12 rounded-full bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] shadow-2xl flex items-center justify-center cursor-pointer border-none outline-none transform active:scale-95 transition-all"
        >
          {isGuideOpen ? <EyeOff className="w-5.5 h-5.5" /> : <HelpCircle className="w-5.5 h-5.5" />}
        </button>
      </div>

    </div>
  );
};

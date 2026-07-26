import React, { useState, useEffect } from 'react';
import { Archive, Download, Share2, Compass, Award, Calendar, RefreshCcw } from 'lucide-react';
import { ArchiveTrip, Trip } from '../types';
import { PRESETS_ARCHIVES } from '../data';
import { Button } from '../components/Button';

interface ArchiveProps {
  pastTrips: ArchiveTrip[];
  onNavigate: (view: string) => void;
  onShowToast: (msg: string) => void;
  onReliveTrip: (trip: Trip) => void;
}

export const ArchiveView: React.FC<ArchiveProps> = ({
  pastTrips,
  onNavigate,
  onShowToast,
  onReliveTrip
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeTrip = pastTrips.length > 0 ? pastTrips[selectedIdx] : PRESETS_ARCHIVES[0];

  useEffect(() => {
    if (activeTrip) {
      drawPoster();
    }
  }, [activeTrip, selectedIdx]);

  const drawPoster = () => {
    const canvas = document.getElementById('poster-canvas') as HTMLCanvasElement;
    if (!canvas || !activeTrip) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Detect theme
    const isDark = document.documentElement.classList.contains('dark') || document.documentElement.getAttribute('data-theme') === 'dark';

    // 1. Draw Background
    const grad = ctx.createLinearGradient(0, 0, 0, 600);
    if (isDark) {
      grad.addColorStop(0, '#0a0e0b');
      grad.addColorStop(1, '#18241c');
    } else {
      grad.addColorStop(0, '#fbfbf9');
      grad.addColorStop(1, '#e3ebd9');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 400, 600);

    // 2. Draw Frame Border
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(28, 63, 36, 0.15)';
    ctx.lineWidth = 15;
    ctx.strokeRect(7.5, 7.5, 385, 585);

    // 3. Draw Header Title
    ctx.fillStyle = isDark ? '#3ed175' : '#1c3f24';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px Outfit';
    ctx.fillText('K O D A G', 200, 60);

    // Subtitle
    ctx.fillStyle = isDark ? '#9cb1a2' : '#58655a';
    ctx.font = '300 11px Inter';
    ctx.fillText('THE SCOTLAND OF INDIA', 200, 80);

    // 4. Draw Route Map
    ctx.strokeStyle = isDark ? 'rgba(62, 209, 117, 0.3)' : 'rgba(28, 63, 36, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(100, 200);
    ctx.quadraticCurveTo(200, 150, 300, 250);
    ctx.lineTo(250, 350);
    ctx.quadraticCurveTo(150, 400, 100, 200);
    ctx.stroke();
    ctx.setLineDash([]); // reset

    // Draw coordinate pins
    const drawPin = (x: number, y: number, name: string) => {
      ctx.fillStyle = '#c59e3d';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#9cb1a2' : '#58655a';
      ctx.font = 'bold 9px Inter';
      ctx.fillText(name, x, y - 12);
    };

    drawPin(100, 200, "Madikeri Center");
    drawPin(300, 250, "Abbey Falls");
    drawPin(250, 350, "Dubare Camp");

    // 5. Draw Title
    ctx.fillStyle = isDark ? '#ecf3ee' : '#181d19';
    ctx.font = '600 24px Outfit';
    ctx.fillText(activeTrip.title.toUpperCase(), 200, 460);

    // Dates
    ctx.fillStyle = '#c59e3d';
    ctx.font = 'bold 11px Inter';
    ctx.fillText(activeTrip.dates, 200, 485);

    // 6. Draw Bottom Stats
    const drawStatColumn = (val: string, label: string, x: number) => {
      ctx.fillStyle = isDark ? '#ecf3ee' : '#181d19';
      ctx.font = 'bold 16px Outfit';
      ctx.fillText(val, x, 530);

      ctx.fillStyle = isDark ? '#9cb1a2' : '#58655a';
      ctx.font = '300 8px Inter';
      ctx.fillText(label.toUpperCase(), x, 545);
    };

    drawStatColumn(activeTrip.distance, "Traveled", 100);
    drawStatColumn(`${activeTrip.days} Days`, "Duration", 200);
    drawStatColumn(`${activeTrip.stats.coffee} Cups`, "Kaapi", 300);
  };

  const handleDownload = () => {
    const canvas = document.getElementById('poster-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `KODAG-Poster-${activeTrip.title.replace(/\s+/g, '-')}.png`;
    link.href = dataURL;
    link.click();
    onShowToast("Retro Journey Poster downloaded!");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`https://kodag.co/archive/trip/${activeTrip.id}`);
    onShowToast("Memory link copied!");
  };

  const handleReliveClick = () => {
    // Generate trip restore parameters
    const restoredTrip: Trip = {
      arrivalDate: "2026-10-12",
      departureDate: "2026-10-15",
      daysCount: activeTrip.days,
      travelType: "Couple",
      budget: "Moderate",
      interests: ["trekking", "coffee-tours"],
      transport: "Self Drive",
      stayPref: "Coffee Estate Stay",
      requirements: [],
      selectedStay: {
        id: "victorian-verandaz",
        name: "Victorian Verandaz",
        type: "Coffee Estate Stay",
        host: "The Chennapas",
        price: 4500,
        rating: 4.8,
        reviews: 142,
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        description: "Colonial heritage stay.",
        amenities: [],
        nearbyAttractions: [],
        nearbyCafes: [],
        nearbyExperiences: [],
        coordinates: { lat: 12.4410, lng: 75.7520 },
        tags: []
      },
      itinerary: [
        {
          day: 1,
          title: `Mist & Coffee Culture`,
          isRainy: true,
          weather: "Rainy, 19°C",
          morning: { time: "09:30 AM", title: "Civet Brew Cupping at Ainmane", desc: "Enjoy Civet kaapi." },
          afternoon: { time: "01:30 PM", title: "Spice Tour", desc: "Walk cardamom pathways." },
          evening: { time: "05:30 PM", title: "Madikeri Fort Walk", desc: "Historical palace walk." },
          restaurants: ["Tiger Tiger"],
          nearbyCafes: ["Ainmane Cafe"],
          nearbyAttractions: ["Madikeri Fort"],
          cost: "₹1,800",
          distance: "18 km",
          travelTime: "40 mins",
          parking: "Paved spaces",
          restrooms: "Available",
          fuel: "HP Madikeri"
        }
      ]
    };

    onReliveTrip(restoredTrip);
    onShowToast(`Restored "${activeTrip.title}" as active trip segment!`);
    onNavigate('itinerary');
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      
      {/* Scrapbook Header Cover */}
      <div className="relative h-64 rounded-lg overflow-hidden border border-neutral-200/50 dark:border-neutral-800/50 shadow-md mb-10">
        <img src={activeTrip.posterImg} alt={activeTrip.title} className="w-full h-full object-cover filter blur-[1px] opacity-75" />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/60 flex flex-col justify-end p-8 text-white">
          <span className="text-[10px] font-bold tracking-widest text-accent-gold uppercase block mb-1">Journal Scrapbook</span>
          <h2 className="font-header text-3xl sm:text-4xl font-bold">{activeTrip.title}</h2>
          <p className="text-xs text-neutral-300 mt-2 font-semibold">🗓️ {activeTrip.dates} • ⛰️ {activeTrip.favoriteDestination}</p>
        </div>
      </div>

      {/* Tabs selector */}
      {pastTrips.length > 1 && (
        <div className="flex justify-center gap-3 mb-10 overflow-x-auto pb-2">
          {pastTrips.map((trip, idx) => (
            <button
              key={trip.id}
              onClick={() => setSelectedIdx(idx)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
                selectedIdx === idx
                  ? 'bg-forest-green dark:bg-[#3ed175] text-white dark:text-[#0a0e0b]'
                  : 'bg-white dark:bg-[#121814] text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 border border-neutral-200/50 dark:border-neutral-800/50'
              }`}
            >
              📜 {trip.title}
            </button>
          ))}
        </div>
      )}

      {/* Scrapbook Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white/70 dark:bg-[#121814]/75 p-6 rounded-lg border border-neutral-200/50 dark:border-neutral-800/50 mb-12 animate-fadeInUp">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-neutral-400 tracking-wider">Distance Covered</span>
          <span className="font-header text-xl sm:text-2xl font-bold mt-0.5">{activeTrip.distance}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-neutral-400 tracking-wider">Days Explored</span>
          <span className="font-header text-xl sm:text-2xl font-bold mt-0.5">{activeTrip.days} Days</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-neutral-400 tracking-wider">Highlight Spot</span>
          <span className="font-header text-sm sm:text-base font-bold mt-1 truncate">{activeTrip.favoriteDestination}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-neutral-400 tracking-wider">Kaapi Consumed</span>
          <span className="font-header text-xl sm:text-2xl font-bold mt-0.5">{activeTrip.stats.coffee} Cups</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Scrapbook Masonry Grid & Timeline */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          
          {/* AI Journey Summary */}
          <div className="glass-panel p-6 rounded-lg border-l-4 border-accent-gold">
            <h4 className="font-header font-bold text-base mb-2">AI Journey Summary</h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed italic">
              "{activeTrip.summary || 'A fascinating excursion scaling ridges, walking through mist-covered estates, and enjoying authentic Kodava hospitality.'}"
            </p>
          </div>

          {/* Visited Timeline */}
          <div>
            <h3 className="font-header text-xl font-bold mb-4">Journey Timeline</h3>
            <div className="flex flex-col gap-4">
              {activeTrip.visited.map((v, i) => (
                <div key={i} className="flex gap-4 items-center p-4 bg-white/50 dark:bg-black/25 border border-neutral-200/20 rounded">
                  <span className="text-xs font-bold text-accent-gold font-header">Day {i + 1}</span>
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pinterest-inspired Masonry Gallery (Polaroids) */}
          <div>
            <h3 className="font-header text-xl font-bold mb-6">Polaroid Memory Wall</h3>
            <div className="pinterest-grid">
              {activeTrip.photos.map((p, idx) => (
                <div 
                  key={idx} 
                  className={`pinterest-item bg-white dark:bg-[#121814] p-4 pb-6 rounded shadow-lg border border-neutral-200/30 transform transition-all duration-300 hover:scale-102 hover:rotate-0 ${
                    idx % 3 === 0 ? 'rotate-1' : idx % 3 === 1 ? '-rotate-1.5' : 'rotate-0.5'
                  }`}
                >
                  <img src={p} alt="Scrapbook Memory" className="w-full h-auto rounded border border-neutral-200/10" />
                  <div className="pt-4 text-center">
                    <span className="font-header text-xs text-neutral-500 italic block">Captured in the mist</span>
                    <span className="text-[9px] text-neutral-400 font-semibold block mt-1">✓ Logged by traveler</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vintage Poster Creator Panel */}
        <div className="glass-panel p-6 sm:p-8 rounded-lg flex flex-col gap-6 h-fit animate-fadeInUp">
          <div>
            <h3 className="font-header text-xl font-bold">Collectible Poster</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">An AI designed vintage poster compiling your travel statistics.</p>
          </div>

          <div className="flex justify-center bg-neutral-100/50 dark:bg-black/20 p-4 rounded border border-neutral-200/10 dark:border-neutral-800/10">
            <canvas id="poster-canvas" width="400" height="600" className="max-w-full h-auto rounded shadow-lg"></canvas>
          </div>

          <div className="flex flex-col gap-3">
            <Button variant="primary" className="w-full text-xs py-3" onClick={handleDownload} icon={<Download className="w-4 h-4" />}>
              Download Poster
            </Button>
            <div className="flex gap-3">
              <Button variant="secondary" className="flex-grow text-xs" onClick={handleShare} icon={<Share2 className="w-4 h-4" />}>
                Share
              </Button>
              <Button variant="secondary" className="flex-grow text-xs" onClick={handleReliveClick} icon={<RefreshCcw className="w-4 h-4" />}>
                Relive
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

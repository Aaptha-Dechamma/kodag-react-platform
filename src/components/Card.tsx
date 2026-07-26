import React from 'react';
import { Star } from 'lucide-react';
import { Stay, Place, Experience } from '../types';

interface StayCardProps {
  stay: Stay;
  onBook: (stayId: string) => void;
}

export const StayCard: React.FC<StayCardProps> = ({ stay, onBook }) => {
  return (
    <div className="glass-card flex flex-col md:flex-row rounded-lg overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-forest-green hover:-translate-y-1">
      <div className="md:w-2/5 min-w-[280px] relative h-64 md:h-auto overflow-hidden">
        <img 
          src={stay.img} 
          alt={stay.name} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <span className="absolute top-4 left-4 bg-accent-gold text-white font-header font-semibold text-xs px-3 py-1.5 rounded-full shadow-sm">
          {stay.type}
        </span>
      </div>
      
      <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-xs uppercase text-accent-gold tracking-widest font-semibold">
                {stay.tags.join(' • ')}
              </span>
              <h3 className="font-header text-2xl md:text-3xl font-semibold mt-1">{stay.name}</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Hosted by <strong className="font-medium">{stay.host}</strong></p>
            </div>
            <div className="flex items-center gap-1 font-semibold text-base">
              <Star className="w-5 h-5 fill-accent-gold stroke-accent-gold" />
              <span>{stay.rating}</span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 font-normal">({stay.reviews})</span>
            </div>
          </div>
          
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">
            {stay.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-neutral-200/50 dark:border-neutral-800/50 mb-6">
            <div>
              <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block mb-2">Amenities Included</span>
              <div className="grid grid-cols-2 gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                {stay.amenities.map(am => (
                  <div key={am} className="flex items-center gap-1.5">
                    <span className="text-forest-green dark:text-[#3ed175]">✓</span>
                    <span>{am}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block mb-2">Nearby Highlights</span>
              <div className="flex flex-col gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                <div className="truncate">📍 Attractions: {stay.nearbyAttractions.join(', ')}</div>
                <div className="truncate">☕ Cafés: {stay.nearbyCafes.join(', ')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">Price per night</span>
            <span className="font-header text-2xl font-bold">
              ₹{stay.price} <span className="text-xs font-normal text-neutral-500 dark:text-neutral-400">tax incl.</span>
            </span>
          </div>
          <button 
            className="px-6 py-3 rounded-md font-header font-medium text-sm text-white bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] dark:text-[#0a0e0b] shadow-md transition-all duration-300 transform active:scale-95 cursor-pointer"
            onClick={() => onBook(stay.id)}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

interface DestinationCardProps {
  place: Place;
  isSaved: boolean;
  onSaveToggle: (placeId: string) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ place, isSaved, onSaveToggle }) => {
  return (
    <div className="group relative h-96 rounded-lg overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
      <img 
        src={place.img} 
        alt={place.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
        <span className="text-[10px] uppercase tracking-wider text-accent-gold font-semibold mb-1">
          {place.category.replace('-', ' ')}
        </span>
        <h3 className="font-header text-2xl font-semibold mb-2">{place.name}</h3>
        <p className="text-xs opacity-0 max-h-0 group-hover:opacity-90 group-hover:max-h-16 transition-all duration-500 leading-relaxed overflow-hidden">
          {place.description}
        </p>
      </div>

      <button 
        className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 transform hover:scale-115 cursor-pointer ${
          isSaved 
            ? 'bg-red-500 text-white' 
            : 'bg-white/80 hover:bg-white text-red-500 backdrop-blur-xs'
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onSaveToggle(place.id);
        }}
      >
        {isSaved ? '♥' : '♡'}
      </button>
    </div>
  );
};

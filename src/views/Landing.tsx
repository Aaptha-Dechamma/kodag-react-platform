import React from 'react';
import { Compass, Sparkles, MapPin, Coffee, CloudRain, Star, ShieldCheck, HeartHandshake, History } from 'lucide-react';
import { Button } from '../components/Button';
import { HOMESTAYS, CAFES, PLACES, EXPERIENCES, COMMUNITY_STORIES } from '../data';

interface LandingProps {
  onNavigate: (view: string) => void;
  onSavePlace: (placeId: string) => void;
  savedPlaces: string[];
  onShowToast: (msg: string) => void;
  featuredReviews: any[];
}

export const Landing: React.FC<LandingProps> = ({
  onNavigate,
  onSavePlace,
  savedPlaces,
  onShowToast,
  featuredReviews
}) => {
  // Curate landing entries
  const destinations = PLACES.slice(0, 3);
  const homestays = HOMESTAYS.filter(s => s.type === 'Homestay' || s.type === 'Coffee Estate Stay').slice(0, 2);
  const resorts = HOMESTAYS.filter(s => s.type === 'Eco Resort' || s.type === 'Villa').slice(0, 2);
  const cafes = CAFES.slice(0, 3);
  const experiences = EXPERIENCES.slice(0, 3);
  const stories = COMMUNITY_STORIES.slice(0, 2);

  const handleBookClick = () => {
    onNavigate('book');
    onShowToast("Browse stays and select your perfect retreat.");
  };

  return (
    <div className="w-full flex flex-col min-h-screen">
      {/* 1. Hero Banner */}
      <section className="relative h-[85vh] mx-6 rounded-lg overflow-hidden flex items-center justify-center bg-black">
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80" 
          alt="Misty landscape of Coorg"
          className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-1000 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        <div className="relative z-10 text-center max-w-4xl px-6 text-white flex flex-col items-center gap-6 animate-fadeInUp">
          <span className="font-header text-sm tracking-[0.2em] text-accent-gold uppercase font-semibold">
            Escape the Chaos and Lose Yourself in the Mist.
          </span>
          <h2 className="font-header text-4xl sm:text-6xl font-black leading-tight tracking-tight">
            Discover the Soul of Kodagu
          </h2>
          <p className="text-base sm:text-lg max-w-2xl font-light opacity-90 leading-relaxed">
            Plan personalized journeys, book authentic homestays, explore hidden gems, and experience the rich culture of Coorg—all in one premium platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <Button variant="primary" icon={<Compass />} onClick={() => onNavigate('plan')}>
              Plan My Trip
            </Button>
            <Button variant="secondary" onClick={() => onNavigate('explore')}>
              Explore Coorg
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Featured Destinations */}
      <section className="max-w-7xl w-full mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Immersive Sights</span>
          <h2 className="font-header text-3xl sm:text-4xl font-bold">Featured Destinations</h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Experience the green ridges, heavy waterfalls, and quiet vistas of Coorg.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map(place => {
            const isSaved = savedPlaces.includes(place.id);
            return (
              <div 
                key={place.id}
                onClick={() => onNavigate('explore')}
                className="group relative h-96 rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
              >
                <img src={place.img} alt={place.name} className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-[10px] uppercase text-accent-gold tracking-widest font-semibold mb-1">{place.category}</span>
                  <h3 className="font-header text-2xl font-semibold">{place.name}</h3>
                </div>
                <button 
                  className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 transform hover:scale-110 cursor-pointer ${
                    isSaved ? 'bg-red-500 text-white' : 'bg-white/80 text-red-500 backdrop-blur-xs'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSavePlace(place.id);
                  }}
                >
                  {isSaved ? '♥' : '♡'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Homestays */}
      <section className="bg-neutral-100/50 dark:bg-neutral-900/30 py-20">
        <div className="max-w-7xl w-full mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Estate Living</span>
            <h2 className="font-header text-3xl sm:text-4xl font-bold">Featured Homestays</h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Live inside working coffee estates and eat traditional meals prepared by local hosts.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {homestays.map(stay => (
              <div 
                key={stay.id} 
                className="glass-card rounded-lg overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={handleBookClick}
              >
                <div className="sm:w-1/2 h-56 sm:h-auto overflow-hidden">
                  <img src={stay.img} alt={stay.name} className="w-full h-full object-cover" />
                </div>
                <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] uppercase font-bold text-accent-gold">{stay.type}</span>
                      <div className="flex items-center gap-1 text-xs font-bold">
                        ★ {stay.rating}
                      </div>
                    </div>
                    <h3 className="font-header text-xl font-semibold">{stay.name}</h3>
                    <p className="text-xs text-neutral-400 mt-1">Host: {stay.host}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-3 line-clamp-3">
                      {stay.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4 mt-4">
                    <span className="font-header text-lg font-bold">₹{stay.price} <span className="text-xs font-normal text-neutral-400">/ night</span></span>
                    <span className="text-xs text-forest-green dark:text-[#3ed175] font-semibold">View Stay →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Resorts */}
      <section className="max-w-7xl w-full mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Eco Luxury</span>
          <h2 className="font-header text-3xl sm:text-4xl font-bold">Featured Resorts & Villas</h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Experience private wooden decks, glass floors, and infinity pools in the canopy.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resorts.map(resort => (
            <div 
              key={resort.id} 
              className="glass-card rounded-lg overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={handleBookClick}
            >
              <div className="sm:w-1/2 h-56 sm:h-auto overflow-hidden">
                <img src={resort.img} alt={resort.name} className="w-full h-full object-cover" />
              </div>
              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] uppercase font-bold text-accent-gold">{resort.type}</span>
                    <div className="flex items-center gap-1 text-xs font-bold">
                      ★ {resort.rating}
                    </div>
                  </div>
                  <h3 className="font-header text-xl font-semibold">{resort.name}</h3>
                  <p className="text-xs text-neutral-400 mt-1">Managed: Professional</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-3 line-clamp-3">
                    {resort.description}
                  </p>
                </div>
                <div className="flex justify-between items-center border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4 mt-4">
                  <span className="font-header text-lg font-bold">₹{resort.price} <span className="text-xs font-normal text-neutral-400">/ night</span></span>
                  <span className="text-xs text-forest-green dark:text-[#3ed175] font-semibold">View Stay →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Top Cafés */}
      <section className="bg-neutral-100/50 dark:bg-neutral-900/30 py-20">
        <div className="max-w-7xl w-full mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Cafe Culture</span>
            <h2 className="font-header text-3xl sm:text-4xl font-bold">Top Aesthetic Cafés</h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Specialty single origin blends, glass floors over waterfalls, and vintage views.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cafes.map(cafe => (
              <div 
                key={cafe.id} 
                className="glass-card rounded-lg overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate('explore')}
              >
                <div className="h-52 overflow-hidden">
                  <img src={cafe.img} alt={cafe.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-accent-gold">{cafe.specialty}</span>
                    <h3 className="font-header text-lg font-semibold mt-1 mb-2">{cafe.name}</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3">
                      {cafe.description}
                    </p>
                  </div>
                  <span className="text-xs text-forest-green dark:text-[#3ed175] font-semibold mt-4 block">View details →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Experiences */}
      <section className="max-w-7xl w-full mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Unforgettable Memories</span>
          <h2 className="font-header text-3xl sm:text-4xl font-bold">Trending Experiences</h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Book high-octane rafting, plantation coffee tasting, or jeep mists.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map(exp => (
            <div 
              key={exp.id} 
              className="glass-card rounded-lg overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img src={exp.img} alt={exp.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">{exp.category}</span>
                  <h3 className="font-header text-lg font-semibold mt-1 mb-2">{exp.name}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">{exp.description}</p>
                </div>
                <div className="flex justify-between items-center border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4 mt-6 text-xs">
                  <span className="text-neutral-400">⏱ {exp.duration}</span>
                  <span className="font-semibold text-neutral-800 dark:text-neutral-200">₹{exp.price} onwards</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. What's Happening in Coorg */}
      <section className="bg-neutral-100/50 dark:bg-neutral-900/30 py-20">
        <div className="max-w-7xl w-full mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Live Bulletin</span>
            <h2 className="font-header text-3xl sm:text-4xl font-bold">What's Happening in Coorg</h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Festivals calendar, current weather status, and road safety updates.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-6 rounded-lg flex flex-col gap-4">
              <div className="flex items-center gap-3 text-accent-gold">
                <Sparkles className="w-6 h-6" />
                <h3 className="font-header text-xl font-semibold text-neutral-800 dark:text-neutral-200">Upcoming Festivals</h3>
              </div>
              <div className="flex flex-col gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                <div>
                  <strong className="block text-neutral-800 dark:text-neutral-200 font-semibold text-sm">Kailpodh (September)</strong>
                  Ancestor blessings and armaments target-shooting festivals.
                </div>
                <hr className="border-neutral-200/50 dark:border-neutral-800/50" />
                <div>
                  <strong className="block text-neutral-800 dark:text-neutral-200 font-semibold text-sm">Kaveri Sankramana (October)</strong>
                  Emergence of holy Cauvery river at Talakaveri shrine.
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-lg flex flex-col gap-4">
              <div className="flex items-center gap-3 text-forest-green dark:text-[#3ed175]">
                <CloudRain className="w-6 h-6" />
                <h3 className="font-header text-xl font-semibold text-neutral-800 dark:text-neutral-200">Current Weather Status</h3>
              </div>
              <div className="flex flex-col gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                <div className="flex justify-between items-center">
                  <span>Temperature:</span>
                  <strong className="text-neutral-800 dark:text-neutral-200">22°C (Misty)</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span>Rain Chance:</span>
                  <strong className="text-neutral-800 dark:text-neutral-200">30% (Light Drizzle)</strong>
                </div>
                <p className="mt-2 p-3 bg-neutral-200/30 dark:bg-neutral-800/30 rounded text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Heavy cloud cover expected on the Western Ghats. Perfect for plantation walks; viewpoints will have mist.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-lg flex flex-col gap-4">
              <div className="flex items-center gap-3 text-red-500">
                <MapPin className="w-6 h-6" />
                <h3 className="font-header text-xl font-semibold text-neutral-800 dark:text-neutral-200">Transit Advisory</h3>
              </div>
              <div className="flex flex-col gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                <div className="p-3 bg-red-500/10 text-red-500 rounded border border-red-500/20">
                  <strong>⚠️ Winding Roads Warning:</strong> Mandalpatti Jeep track is slightly muddy. Travel with approved 4x4 drivers only.
                </div>
                <div className="p-3 bg-green-500/10 text-green-500 rounded border border-green-500/20">
                  <strong>✓ Safe Transit:</strong> Madikeri-Mysore Highway is clear and fully paved.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Community Stories */}
      <section className="max-w-7xl w-full mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Traveler Journals</span>
          <h2 className="font-header text-3xl sm:text-4xl font-bold">Community Stories</h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">Read verified reviews, tips, and hidden locations logged by other travelers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map(story => (
            <div 
              key={story.id} 
              className="glass-panel p-6 rounded-lg flex flex-col justify-between gap-4 cursor-pointer"
              onClick={() => onNavigate('community')}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <img src={story.avatar} alt={story.author} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <span className="font-semibold text-sm block">{story.author}</span>
                    <span className="text-[10px] text-neutral-400">Explorer</span>
                  </div>
                </div>
                <h3 className="font-header text-lg font-semibold mb-2">{story.title}</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                  {story.content}
                </p>
              </div>
              <div className="flex justify-between items-center border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4 mt-2 text-xs text-neutral-400">
                <span>❤️ {story.likes} Likes</span>
                <span>💬 {story.comments.length} Comments</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8.5 KODAG Feedback Testimonials */}
      <section className="bg-white/50 dark:bg-black/10 py-20 border-t border-b border-neutral-200/30 dark:border-neutral-800/30">
        <div className="max-w-7xl w-full mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Traveler Feedback</span>
            <h2 className="font-header text-3xl sm:text-4xl font-bold">KODAG Planning Reviews</h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">See how explorers rate their trip compilation, stay booking, and live navigation HUD experiences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(featuredReviews.length > 0 ? featuredReviews : [
              {
                id: "feat-rev-1",
                author: "Sneha Rao",
                location: "Bangalore",
                comment: "KODAG made planning our family stay simple! Toggling weather when rain hit Day 2 saved our sightseeing plans completely.",
                ratingOverall: 5,
                ratingPlanning: 5,
                ratingStays: 4,
                ratingNavigation: 5,
                ratingPlanner: 5,
                ratingExperiences: 5,
                photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=300&q=80"
              },
              {
                id: "feat-rev-2",
                author: "Arjun Das",
                location: "Kochi",
                comment: "Loved the collectible vintage poster downloader! The off-road jeep recommendations were spot on and saved us a lot of time.",
                ratingOverall: 5,
                ratingPlanning: 5,
                ratingStays: 5,
                ratingNavigation: 4,
                ratingPlanner: 5,
                ratingExperiences: 4,
                photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80"
              },
              {
                id: "feat-rev-3",
                author: "Devansh G.",
                location: "Mumbai",
                comment: "The live companion map layers (pharmacies, ATMs, viewpoints) are incredibly useful during remote estate drives in South Coorg.",
                ratingOverall: 5,
                ratingPlanning: 4,
                ratingStays: 5,
                ratingNavigation: 5,
                ratingPlanner: 4,
                ratingExperiences: 5,
                photo: null
              }
            ]).map(rev => (
              <div key={rev.id} className="glass-panel p-6 sm:p-8 rounded-lg flex flex-col justify-between gap-5 shadow-sm">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <strong className="block text-sm font-semibold">{rev.author}</strong>
                      <span className="text-[10px] text-neutral-400">{rev.location} • Verified Traveler</span>
                    </div>
                    <span className="text-accent-gold font-bold">{"★".repeat(rev.ratingOverall)}</span>
                  </div>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4">
                    "{rev.comment}"
                  </p>

                  {/* Rating Breakdown grid */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-400 border-t border-neutral-200/30 pt-3">
                    <div className="flex justify-between"><span>Planning:</span> <strong className="text-neutral-700 dark:text-neutral-300">{rev.ratingPlanning}/5</strong></div>
                    <div className="flex justify-between"><span>Stays:</span> <strong className="text-neutral-700 dark:text-neutral-300">{rev.ratingStays}/5</strong></div>
                    <div className="flex justify-between"><span>Planner:</span> <strong className="text-neutral-700 dark:text-neutral-300">{rev.ratingPlanner}/5</strong></div>
                    <div className="flex justify-between"><span>Navigation:</span> <strong className="text-neutral-700 dark:text-neutral-300">{rev.ratingNavigation}/5</strong></div>
                  </div>
                </div>

                {rev.photo && (
                  <div className="h-32 rounded overflow-hidden border border-neutral-200/10 mt-2">
                    <img src={rev.photo} alt="Travel snippet" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Why Choose KODAG */}
      <section className="bg-neutral-100/50 dark:bg-neutral-900/30 py-20">
        <div className="max-w-7xl w-full mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Travel Reimagined</span>
            <h2 className="font-header text-3xl sm:text-4xl font-bold">Why Choose KODAG</h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">A complete digital companion supporting you throughout your Coorg trip.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-lg flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-accent-gold/15 text-accent-gold rounded-xl flex items-center justify-center text-xl font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-header text-xl font-semibold">100% Verified Stays</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Direct connections with estate owners, preventing middleman markups and guaranteeing genuine hospitality.
              </p>
            </div>
            <div className="glass-card p-8 rounded-lg flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-accent-gold/15 text-accent-gold rounded-xl flex items-center justify-center text-xl font-bold">
                <CloudRain className="w-6 h-6" />
              </div>
              <h3 className="font-header text-xl font-semibold">Weather-Adaptive Itineraries</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Rain blocks waterfalls and viewpoints. KODAG dynamically updates your daily route to indoor museum spice tours.
              </p>
            </div>
            <div className="glass-card p-8 rounded-lg flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-accent-gold/15 text-accent-gold rounded-xl flex items-center justify-center text-xl font-bold">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-header text-xl font-semibold">Community Shared Maps</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Access hidden coordinates shared on traveler diaries that you won't find on commercial mapping platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-16 border-t border-neutral-800 mt-auto">
        <div className="max-w-7xl w-full mx-auto px-6 grid grid-cols-1 sm:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-header text-2xl font-bold tracking-widest text-white">KODAG</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Intelligent digital travel operating system built exclusively for Coorg, Karnataka. Escape the chaos, lose yourself in the mist.
            </p>
          </div>
          <div>
            <h4 className="font-header font-semibold text-white mb-4">Discover</h4>
            <div className="flex flex-col gap-2 text-xs">
              <button onClick={() => onNavigate('explore')} className="text-left hover:text-white cursor-pointer">Explore Guide</button>
              <button onClick={() => onNavigate('book')} className="text-left hover:text-white cursor-pointer">Stays & Resorts</button>
              <button onClick={() => onNavigate('explore')} className="text-left hover:text-white cursor-pointer">Local Cuisine</button>
            </div>
          </div>
          <div>
            <h4 className="font-header font-semibold text-white mb-4">Tools</h4>
            <div className="flex flex-col gap-2 text-xs">
              <button onClick={() => onNavigate('plan')} className="text-left hover:text-white cursor-pointer">Personalized Planner</button>
              <button onClick={() => onNavigate('collaborate')} className="text-left hover:text-white cursor-pointer">Trip Collaboration</button>
              <button onClick={() => onNavigate('dashboard')} className="text-left hover:text-white cursor-pointer">User Dashboard</button>
            </div>
          </div>
          <div>
            <h4 className="font-header font-semibold text-white mb-4">Contact</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Have questions about Kodava stays or local guides?<br />
              📧 support@kodag.co<br />
              📞 +91 8272 223450
            </p>
          </div>
        </div>
        <div className="max-w-7xl w-full mx-auto px-6 border-t border-neutral-800 pt-8 mt-12 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} KODAG Platform. All rights reserved. Travel Smarter, Explore Better. Built for Coorg Tourism.
        </div>
      </footer>
    </div>
  );
};

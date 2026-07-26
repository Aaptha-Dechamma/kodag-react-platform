import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Splash } from './views/Splash';
import { Landing } from './views/Landing';
import { Explore } from './views/Explore';
import { Plan } from './views/Plan';
import { Book } from './views/Book';
import { Itinerary } from './views/Itinerary';
import { Collaborate } from './views/Collaborate';
import { Companion } from './views/Companion';
import { ArchiveView } from './views/Archive';
import { Community } from './views/Community';
import { Dashboard } from './views/Dashboard';
import { Login } from './views/Login';
import { Admin } from './views/Admin';
import { Trip, Stay, ItineraryDay, ArchiveTrip } from './types';
import { Modal } from './components/Modal';
import { Button } from './components/Button';
import { Star, Image as ImageIcon } from 'lucide-react';

export const App: React.FC = () => {
  // Navigation Router state (Starts with 'splash'!)
  const [view, setView] = useState<string>('splash');
  
  // Theme state
  const [theme, setTheme] = useState<string>(localStorage.getItem('kodag-theme') || 'light');
  
  // Wishlist state
  const [savedPlaces, setSavedPlaces] = useState<string[]>(
    JSON.parse(localStorage.getItem('kodag-saved-places') || '[]')
  );
  const [savedStays, setSavedStays] = useState<string[]>(
    JSON.parse(localStorage.getItem('kodag-saved-stays') || '[]')
  );

  // Active Trip segments
  const [currentTrip, setCurrentTrip] = useState<Trip | null>(null);
  
  // Completed trips archive
  const [pastTrips, setPastTrips] = useState<ArchiveTrip[]>([]);
  
  // Selected index for past trip archives tab
  const [selectedArchiveIdx, setSelectedArchiveIdx] = useState<number>(0);
  
  // Live companion HUD floating badge visibility flag
  const [isTripActive, setIsTripActive] = useState<boolean>(false);
  
  // Toast notifications state
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(
    localStorage.getItem('kodag-is-logged-in') === 'true'
  );
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>(
    localStorage.getItem('kodag-user') ? JSON.parse(localStorage.getItem('kodag-user')!) : null
  );
  const [redirectView, setRedirectView] = useState<string | null>(null);

  // End-of-Trip Feedback Survey States
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);
  const [featuredReviews, setFeaturedReviews] = useState<any[]>([]);
  
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackPhoto, setFeedbackPhoto] = useState<string | null>(null);
  const [feedbackRatings, setFeedbackRatings] = useState({
    planning: 5,
    stayBooking: 5,
    tripPlanner: 5,
    localExperiences: 5,
    navigation: 5,
    overall: 5
  });

  useEffect(() => {
    // Sync theme attributes on document root
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('kodag-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSavePlace = (placeId: string) => {
    let list = [...savedPlaces];
    const idx = list.indexOf(placeId);
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(placeId);
    }
    setSavedPlaces(list);
    localStorage.setItem('kodag-saved-places', JSON.stringify(list));
  };

  const handleSaveStay = (stayId: string) => {
    let list = [...savedStays];
    const idx = list.indexOf(stayId);
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(stayId);
    }
    setSavedStays(list);
    localStorage.setItem('kodag-saved-stays', JSON.stringify(list));
  };

  const showToast = (message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const handlePlanComplete = (trip: Trip) => {
    setCurrentTrip(trip);
    setView('book');
    showToast("Planner preferences saved! Select your stays.");
  };

  // Enforces login guard when confirming stay booking
  const handleBookStay = (stay: Stay) => {
    if (!isLoggedIn) {
      setRedirectView('book');
      setView('login');
      showToast("Authentication required to book verified stays.");
      return;
    }

    if (!currentTrip) return;

    const days = currentTrip.daysCount || 3;
    const itineraryList: ItineraryDay[] = [];
    const isRainyPattern = [false, true, false, false];

    // Generate weather responsive day cards
    for (let d = 1; d <= days; d++) {
      const isRainy = isRainyPattern[(d - 1) % 4];
      if (isRainy) {
        itineraryList.push({
          day: d,
          title: `Mist & Coffee Culture`,
          isRainy: true,
          weather: "Heavy Rain & Mist, 19°C",
          morning: {
            time: "09:30 AM",
            title: "Civet Brew Cupping at Ainmane Café",
            desc: "Escape the morning downpour inside Madikeri. Enjoy civet coffee and local honey waffles."
          },
          afternoon: {
            time: "01:30 PM",
            title: "Traditional Cooking Class",
            desc: "Return to your stay for a cozy culinary class. Cook steamed dumplings (Kadambuttu) with the host."
          },
          evening: {
            time: "06:00 PM",
            title: "Historic Walk: Omkareshwara Temple",
            desc: "A short, covered walk around the temple pond under the evening mist."
          },
          restaurants: ["Tiger Tiger Restaurant (Indoors)", "Raintree Dine"],
          nearbyCafes: ["Ainmane Cafe", "Coffee Cup Madikeri"],
          nearbyAttractions: ["Madikeri Fort", "Raja's Tomb"],
          cost: "₹1,800",
          distance: "18 km",
          travelTime: "40 mins",
          parking: "Available at Ainmane & Temple",
          restrooms: "Available at Stay & Ainmane",
          fuel: "HP Petrol Station, 2km from Temple"
        });
      } else {
        itineraryList.push({
          day: d,
          title: `Hill Views & Cascades`,
          isRainy: false,
          weather: "Sunny skies, 24°C",
          morning: {
            time: "08:30 AM",
            title: "Mist Trek to Mandalpatti Peak",
            desc: "An early 4x4 open-top jeep safari to catch the sweeping sunrise valley views."
          },
          afternoon: {
            time: "01:00 PM",
            title: "Dubare Elephant Camp",
            desc: "Breathe in the riverside breeze and participate in feeding/bathing the elephants."
          },
          evening: {
            time: "05:30 PM",
            title: "Sunset at Raja's Seat",
            desc: "Stroll in the flowery gardens where Kings of Kodagu watched twilight fill the valleys."
          },
          restaurants: ["Coorg Cuisine (Virajpet)", "Town Food Court"],
          nearbyCafes: ["Fifth Gen Cafe Container", "Nisargadhama Brews"],
          nearbyAttractions: ["Tadiandamol Peak", "Nagarhole Park"],
          cost: "₹3,200",
          distance: "45 km",
          travelTime: "1 hr 15 mins",
          parking: "Jeep parking lot available",
          restrooms: "Available at Dubare ticketing area",
          fuel: "Indian Oil Virajpet road"
        });
      }
    }

    const updated = {
      ...currentTrip,
      selectedStay: stay,
      itinerary: itineraryList
    };

    setCurrentTrip(updated);
    setView('itinerary');
    showToast(`Stay at ${stay.name} confirmed! Itinerary generated.`);
  };

  const handleUpdateItinerary = (itinerary: ItineraryDay[]) => {
    if (currentTrip) {
      setCurrentTrip({ ...currentTrip, itinerary });
    }
  };

  const handleStartTrip = () => {
    setIsTripActive(true);
    setView('companion');
    showToast("Trip started! Dashboard switched to active segment HUD.");
  };

  // Open feedback modal instead of ending trip immediately
  const handleTriggerEndTrip = () => {
    setShowFeedbackModal(true);
  };

  const handleEndTripSubmit = () => {
    if (!currentTrip) return;

    // Log rating to Homepage Testimonials
    const newFeedback = {
      id: "feat-rev-" + Date.now(),
      author: user?.name || "Guest Explorer",
      location: "Verified Traveler",
      comment: feedbackText || "Incredible trip compiled on KODAG! Stays booking and navigation routes worked smoothly.",
      ratingOverall: feedbackRatings.overall,
      ratingPlanning: feedbackRatings.planning,
      ratingStays: feedbackRatings.stayBooking,
      ratingNavigation: feedbackRatings.navigation,
      ratingPlanner: feedbackRatings.tripPlanner,
      ratingExperiences: feedbackRatings.localExperiences,
      photo: feedbackPhoto
    };

    setFeaturedReviews(prev => [newFeedback, ...prev]);

    // Archive segment
    const arch: ArchiveTrip = {
      id: 'arch-' + Date.now(),
      title: `${currentTrip.daysCount} Days in Misty Coorg`,
      dates: `${currentTrip.arrivalDate} - ${currentTrip.departureDate}`,
      days: currentTrip.daysCount,
      distance: "142 km",
      stats: { stays: 1, coffee: 8, waterfalls: 2, treks: 1 },
      posterImg: currentTrip.selectedStay ? currentTrip.selectedStay.img : "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      favoriteDestination: currentTrip.itinerary && currentTrip.itinerary[0] ? currentTrip.itinerary[0].morning.title : "Mandalpatti Peak",
      summary: `A gorgeous retreat hosted at ${currentTrip.selectedStay?.name}. Sighed under plantation mists, walked spice paths, and had traditional Kodava curries.`,
      visited: currentTrip.itinerary ? currentTrip.itinerary.map(day => day.title) : ["Coorg Wilderness"],
      photos: [
        "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=300&q=80"
      ]
    };

    setPastTrips(prev => [arch, ...prev]);
    setSelectedArchiveIdx(0);
    setIsTripActive(false);
    setCurrentTrip(null);
    setShowFeedbackModal(false);
    
    // Reset form
    setFeedbackText("");
    setFeedbackPhoto(null);
    setFeedbackRatings({
      planning: 5,
      stayBooking: 5,
      tripPlanner: 5,
      localExperiences: 5,
      navigation: 5,
      overall: 5
    });

    setView('archive');
    showToast("Feedback submitted! Journey archived.");
  };

  const handleSimulateFeedbackPhoto = () => {
    setFeedbackPhoto("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80");
    showToast("Feedback photo snippet attached!");
  };

  // Auth Handling
  const handleLoginSuccess = (loggedInUser: { name: string; email: string; avatar: string }) => {
    setIsLoggedIn(true);
    setUser(loggedInUser);
    localStorage.setItem('kodag-is-logged-in', 'true');
    localStorage.setItem('kodag-user', JSON.stringify(loggedInUser));
    
    // Redirect logic
    const next = redirectView || 'dashboard';
    setView(next);
    setRedirectView(null);
    showToast(`Welcome back, ${loggedInUser.name}!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('kodag-is-logged-in');
    localStorage.removeItem('kodag-user');
    setView('landing');
    showToast("Signed out successfully.");
  };

  const triggerAuthWall = (viewAfterLogin: string) => {
    setRedirectView(viewAfterLogin);
    setView('login');
  };

  // Custom view navigator wrapper to intercept protected pages
  const handleNavigate = (targetView: string) => {
    if (['dashboard', 'archive', 'collaborate'].includes(targetView) && !isLoggedIn) {
      triggerAuthWall(targetView);
      showToast("Authentication required to access this dashboard feature.");
      return;
    }
    setView(targetView);
  };

  // Relive trip state setter
  const handleReliveTrip = (trip: Trip) => {
    setCurrentTrip(trip);
  };

  // Render cinematic splash screen or layout frame
  if (view === 'splash') {
    return <Splash onGetStarted={() => setView('landing')} />;
  }

  if (view === 'login') {
    return (
      <Login 
        onLoginSuccess={handleLoginSuccess} 
        onCancel={() => {
          setView('landing');
          setRedirectView(null);
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fbfbf9] text-[#181d19] dark:bg-[#0a0e0b] dark:text-[#ecf3ee] flex flex-col font-sans transition-colors duration-500">
      {/* Floating Navigation */}
      <Navigation 
        currentView={view} 
        onNavigate={handleNavigate} 
        theme={theme} 
        onToggleTheme={handleToggleTheme}
        isLoggedIn={isLoggedIn}
        user={user}
      />

      {/* Main view slot */}
      <main className="flex-grow pt-28 pb-16">
        {view === 'landing' && (
          <Landing 
            onNavigate={handleNavigate} 
            onSavePlace={handleSavePlace} 
            savedPlaces={savedPlaces}
            onShowToast={showToast}
            featuredReviews={featuredReviews}
          />
        )}
        {view === 'explore' && (
          <Explore 
            onSavePlace={handleSavePlace} 
            savedPlaces={savedPlaces} 
            onNavigate={handleNavigate}
            onShowToast={showToast}
            isLoggedIn={isLoggedIn}
            onTriggerAuth={triggerAuthWall}
          />
        )}
        {view === 'plan' && (
          <Plan onPlanComplete={handlePlanComplete} />
        )}
        {view === 'book' && (
          <Book 
            currentTrip={currentTrip} 
            onBookStay={handleBookStay} 
            onShowToast={showToast}
            isLoggedIn={isLoggedIn}
            onTriggerAuth={triggerAuthWall}
            savedStays={savedStays}
            onSaveStay={handleSaveStay}
          />
        )}
        {view === 'itinerary' && (
          <Itinerary 
            currentTrip={currentTrip} 
            onUpdateItinerary={handleUpdateItinerary} 
            onStartTrip={handleStartTrip} 
            onNavigate={handleNavigate}
            isLoggedIn={isLoggedIn}
            onTriggerAuth={triggerAuthWall}
          />
        )}
        {view === 'collaborate' && (
          <Collaborate 
            currentTrip={currentTrip} 
            onNavigate={handleNavigate} 
            onShowToast={showToast}
          />
        )}
        {view === 'companion' && (
          <Companion 
            currentTrip={currentTrip} 
            onEndTrip={handleTriggerEndTrip} 
            onNavigate={handleNavigate} 
          />
        )}
        {view === 'archive' && (
          <ArchiveView 
            pastTrips={pastTrips} 
            onNavigate={handleNavigate} 
            onShowToast={showToast}
            onReliveTrip={handleReliveTrip}
          />
        )}
        {view === 'community' && (
          <Community 
            onShowToast={showToast} 
            isLoggedIn={isLoggedIn}
            onTriggerAuth={triggerAuthWall}
          />
        )}
        {view === 'dashboard' && (
          <Dashboard 
            currentTrip={currentTrip} 
            pastTrips={pastTrips} 
            savedPlaces={savedPlaces} 
            onNavigate={handleNavigate}
            onSetArchiveIdx={setSelectedArchiveIdx}
            onShowToast={showToast}
            user={user}
            onLogout={handleLogout}
          />
        )}
        {view === 'admin' && (
          <Admin onShowToast={showToast} />
        )}
      </main>

      {/* Global floating Active Companion widget */}
      {isTripActive && (
        <div 
          onClick={() => handleNavigate('companion')}
          className="fixed bottom-6 left-6 z-[1000] flex items-center gap-2 px-5 py-3 rounded-full bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] shadow-xl border border-white/10 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block animate-ping"></span>
          <span className="text-xs uppercase font-header font-bold tracking-wider">Live Segment HUD</span>
        </div>
      )}

      {/* End of Trip Feedback Survey Modal */}
      <Modal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        title="Rate Your KODAG Planning Experience"
      >
        <div className="flex flex-col gap-5 text-xs text-neutral-800 dark:text-neutral-200">
          <p className="text-neutral-500 leading-relaxed">
            How was your experience planning your Coorg trip with KODAG? Rate our planning segments:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-neutral-200/35 py-4">
            {[
              { key: 'planning', label: '🗂️ Planning Experience' },
              { key: 'stayBooking', label: '🏨 Stay Booking' },
              { key: 'tripPlanner', label: '🗓️ Trip Planner' },
              { key: 'localExperiences', label: '🛶 Local Experiences' },
              { key: 'navigation', label: '🧭 Navigation' },
              { key: 'overall', label: '⭐ Overall Experience' }
            ].map(rateItem => {
              const currentVal = feedbackRatings[rateItem.key as keyof typeof feedbackRatings];
              return (
                <div key={rateItem.key} className="flex flex-col gap-1.5">
                  <span className="font-semibold">{rateItem.label}</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(starNum => (
                      <button
                        key={starNum}
                        onClick={() => setFeedbackRatings({ ...feedbackRatings, [rateItem.key]: starNum })}
                        className="cursor-pointer"
                      >
                        <Star className={`w-5 h-5 ${starNum <= currentVal ? 'fill-accent-gold text-accent-gold' : 'text-neutral-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-semibold uppercase text-[10px] text-neutral-400">Share your thoughts</label>
            <textarea
              value={feedbackText}
              onChange={e => setFeedbackText(e.target.value)}
              style={{ height: '70px', resize: 'none' }}
              className="w-full p-2.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded outline-none text-xs"
              placeholder="What did you love or how can we improve?"
            />
          </div>

          <div className="flex justify-between items-center mt-2">
            <button 
              onClick={handleSimulateFeedbackPhoto}
              className="flex items-center gap-1.5 text-neutral-500 font-semibold cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-emerald-500" />
              <span>{feedbackPhoto ? 'Photo Attached' : 'Attach Photo/Video'}</span>
            </button>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setShowFeedbackModal(false)}>Skip</Button>
              <Button variant="primary" onClick={handleEndTripSubmit}>Submit Review</Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Toast Containers */}
      <div className="fixed bottom-6 right-6 z-[3000] flex flex-col gap-2.5 max-w-sm w-full">
        {toasts.map(t => (
          <div 
            key={t.id}
            className="p-4 bg-neutral-900 text-white dark:bg-[#ecf3ee] dark:text-[#0a0e0b] font-medium text-xs rounded-md shadow-2xl animate-[slideIn_0.3s_cubic-bezier(0.16,1,0.3,1)] border border-white/10 dark:border-black/10"
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Add slideIn animations style */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

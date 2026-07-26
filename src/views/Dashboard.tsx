import React, { useState } from 'react';
import { Calendar, History, Heart, Settings, User, FileText, Download, Shield } from 'lucide-react';
import { Trip, ArchiveTrip, Place, Stay } from '../types';
import { PRESETS_ARCHIVES, PLACES } from '../data';
import { Button } from '../components/Button';

interface DashboardProps {
  currentTrip: Trip | null;
  pastTrips: ArchiveTrip[];
  savedPlaces: string[];
  onNavigate: (view: string) => void;
  onSetArchiveIdx: (idx: number) => void;
  onShowToast: (msg: string) => void;
  user: { name: string; email: string; avatar: string } | null;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  currentTrip,
  pastTrips,
  savedPlaces,
  onNavigate,
  onSetArchiveIdx,
  onShowToast,
  user,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'wishlist' | 'bookings' | 'saved' | 'archive' | 'settings' | 'profile'>('profile');
  
  const [profile, setProfile] = useState({
    name: user?.name || "Aisha Verma",
    email: user?.email || "aisha.verma@example.com",
    avatar: user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    phone: "+91 98765 43210",
    diet: "veg",
    emergencyContact: "Vikram Verma (+91 99988 87766)"
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    smsAlerts: false,
    weatherAlerts: true
  });

  const savedList = PLACES.filter(p => savedPlaces.includes(p.id));
  const pastList = pastTrips.length > 0 ? pastTrips : PRESETS_ARCHIVES;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast("Profile details updated successfully!");
  };

  const handleOpenArchive = (idx: number) => {
    onSetArchiveIdx(idx);
    onNavigate('archive');
  };

  const handleSaveSettings = () => {
    onShowToast("Notification rules saved.");
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Nav */}
        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-lg text-center">
            <img 
              src={profile.avatar} 
              alt="User Avatar" 
              className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-forest-green/20 dark:border-[#3ed175]/20"
            />
            <strong className="font-header text-lg block">{profile.name}</strong>
            <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider">Premium Explorer</span>
            
            <button 
              onClick={onLogout}
              className="mt-4 text-xs font-bold text-red-500 hover:text-red-600 block mx-auto cursor-pointer"
            >
              Sign Out
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
              { id: 'upcoming', label: 'Upcoming Trips', icon: <Calendar className="w-4 h-4" /> },
              { id: 'past', label: 'Past Trips', icon: <History className="w-4 h-4" /> },
              { id: 'bookings', label: 'Stays Bookings', icon: <FileText className="w-4 h-4" /> },
              { id: 'wishlist', label: 'Wishlist (Places)', icon: <Heart className="w-4 h-4" /> },
              { id: 'archive', label: 'Journey Archive', icon: <History className="w-4 h-4" /> },
              { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`p-3.5 px-5 rounded-md text-xs font-semibold tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white'
                    : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div>
            <h2 className="font-header text-3xl font-bold uppercase tracking-wide">
              {activeTab === 'profile' && 'My Profile'}
              {activeTab === 'upcoming' && 'Upcoming Trips'}
              {activeTab === 'past' && 'Journey History'}
              {activeTab === 'bookings' && 'Stays Bookings'}
              {activeTab === 'wishlist' && 'Saved Wishlist'}
              {activeTab === 'archive' && 'Journey Archive'}
              {activeTab === 'settings' && 'Account Settings'}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
              {activeTab === 'profile' && 'Update your emergency contacts and diet settings.'}
              {activeTab === 'upcoming' && 'Review details for your upcoming Coorg trip.'}
              {activeTab === 'past' && 'Explore your completed travel timelines.'}
              {activeTab === 'bookings' && 'Access lodging invoices and reservation vouchers.'}
              {activeTab === 'wishlist' && 'Manage your bookmarked Coorg destinations.'}
              {activeTab === 'archive' && 'Download vintage collectibles and posters.'}
              {activeTab === 'settings' && 'Configure custom weather warning pushes.'}
            </p>
          </div>

          <div className="mt-4">
            
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="glass-panel p-6 sm:p-8 rounded-lg max-w-xl animate-fadeInUp">
                <form onSubmit={handleSaveProfile} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Full Name</label>
                    <input 
                      type="text" 
                      value={profile.name}
                      onChange={e => setProfile({ ...profile, name: e.target.value })}
                      className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-sm text-neutral-800 dark:text-neutral-100"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Email Address</label>
                    <input 
                      type="email" 
                      value={profile.email}
                      onChange={e => setProfile({ ...profile, email: e.target.value })}
                      className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-sm text-neutral-800 dark:text-neutral-100"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Phone Number</label>
                    <input 
                      type="text" 
                      value={profile.phone}
                      onChange={e => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-sm text-neutral-800 dark:text-neutral-100"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Dietary Preferences</label>
                    <select 
                      value={profile.diet}
                      onChange={e => setProfile({ ...profile, diet: e.target.value })}
                      className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-sm text-neutral-800 dark:text-neutral-100"
                    >
                      <option value="none">No preference</option>
                      <option value="veg">Vegetarian only</option>
                      <option value="non-veg">Non-vegetarian</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Emergency Contact</label>
                    <input 
                      type="text" 
                      value={profile.emergencyContact}
                      onChange={e => setProfile({ ...profile, emergencyContact: e.target.value })}
                      className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-sm text-neutral-800 dark:text-neutral-100"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="mt-2">
                    Save Profile Changes
                  </Button>
                </form>
              </div>
            )}

            {/* Upcoming Tab */}
            {activeTab === 'upcoming' && (
              currentTrip ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-panel p-6 rounded-lg flex flex-col gap-4 animate-fadeInUp">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase px-3 py-1 bg-accent-gold-light text-accent-gold rounded-full">Planned</span>
                      <span className="text-xs text-neutral-400">{currentTrip.arrivalDate}</span>
                    </div>
                    <h3 className="font-header text-xl font-bold">{currentTrip.daysCount} Days in Coorg</h3>
                    
                    <div className="flex flex-col gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-4">
                      <span>🏨 Stay: <strong>{currentTrip.selectedStay ? currentTrip.selectedStay.name : 'Not Booked'}</strong></span>
                      <span>🚗 Transit: <strong>{currentTrip.transport}</strong></span>
                      <span>👥 Group: <strong>{currentTrip.travelType}</strong></span>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <Button variant="primary" className="flex-1 text-xs" onClick={() => onNavigate('itinerary')}>Open Trip</Button>
                      <Button variant="secondary" className="flex-1 text-xs" onClick={() => onNavigate('collaborate')}>Invite</Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-sm text-neutral-500 mb-4">You do not have any upcoming trip segments planned yet.</p>
                  <Button variant="primary" onClick={() => onNavigate('plan')}>Plan a New Trip</Button>
                </div>
              )
            )}

            {/* Past Tab */}
            {activeTab === 'past' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pastList.map((trip, idx) => (
                  <div key={trip.id} className="glass-panel p-6 rounded-lg flex flex-col gap-4 animate-fadeInUp">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full">Completed</span>
                      <span className="text-xs text-neutral-400">{trip.dates}</span>
                    </div>
                    <h3 className="font-header text-lg font-bold">{trip.title}</h3>
                    <div className="flex flex-col gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-3">
                      <span>📍 Spots: {trip.visited.length} visited</span>
                      <span>🚗 Distance: {trip.distance}</span>
                      <span>🏅 Highlight: {trip.favoriteDestination}</span>
                    </div>
                    <Button variant="primary" className="mt-4 text-xs" onClick={() => handleOpenArchive(idx)}>Open Archive</Button>
                  </div>
                ))}
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              currentTrip?.selectedStay ? (
                <div className="glass-panel p-6 sm:p-8 rounded-lg max-w-2xl animate-fadeInUp">
                  <div className="flex justify-between items-start border-b border-neutral-200/50 dark:border-neutral-800/50 pb-5 mb-5">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-accent-gold font-header">Booking Confirmed</span>
                      <h3 className="font-header text-2xl font-bold mt-1">{currentTrip.selectedStay.name}</h3>
                      <p className="text-xs text-neutral-400 mt-1">{currentTrip.selectedStay.type} • Hosted by {currentTrip.selectedStay.host}</p>
                    </div>
                    <span className="font-header text-xl font-bold">₹{currentTrip.selectedStay.price * currentTrip.daysCount}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-6 text-xs mb-6">
                    <div>
                      <span className="text-neutral-400 block">CHECK-IN</span>
                      <strong className="text-sm font-semibold">{currentTrip.arrivalDate} (12:00 PM)</strong>
                    </div>
                    <div>
                      <span className="text-neutral-400 block">CHECK-OUT</span>
                      <strong className="text-sm font-semibold">{currentTrip.departureDate} (11:00 AM)</strong>
                    </div>
                    <div>
                      <span className="text-neutral-400 block">DURATION</span>
                      <strong className="text-sm font-semibold">{currentTrip.daysCount} Nights</strong>
                    </div>
                    <div>
                      <span className="text-neutral-400 block">GUEST COUNT</span>
                      <strong className="text-sm font-semibold">{currentTrip.travelType} Segment</strong>
                    </div>
                  </div>

                  {/* Mock Barcode */}
                  <div className="p-4 bg-neutral-100 dark:bg-black/30 border border-neutral-200/50 dark:border-neutral-800/50 rounded flex flex-col items-center justify-center gap-2">
                    <span className="font-mono text-xs tracking-[8px] text-neutral-700 dark:text-neutral-300 select-all">|||||II||III||I|||I|||</span>
                    <span className="text-[9px] uppercase tracking-wider text-neutral-400">Voucher Ref: KDG-{currentTrip.selectedStay.id.toUpperCase()}-2026</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-sm text-neutral-500 mb-4">No active lodging bookings found. Plan a trip and choose a stay.</p>
                  <Button variant="primary" onClick={() => onNavigate('plan')}>Plan My Trip</Button>
                </div>
              )
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              savedList.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {savedList.map(place => (
                    <div key={place.id} className="glass-card rounded-lg overflow-hidden flex flex-col justify-between shadow-sm animate-fadeInUp">
                      <div className="h-44 overflow-hidden">
                        <img src={place.img} alt={place.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-5 flex-grow flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-accent-gold">{place.category.replace('-', ' ')}</span>
                          <h3 className="font-header text-lg font-bold mt-1 mb-2">{place.name}</h3>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">{place.description}</p>
                        </div>
                        <Button variant="primary" className="w-full mt-4 text-xs py-2" onClick={() => onNavigate('plan')}>Add to Itinerary</Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-sm text-neutral-500 mb-4">Your saved places wishlist is empty.</p>
                  <Button variant="primary" onClick={() => onNavigate('explore')}>Explore Attractions</Button>
                </div>
              )
            )}

            {/* Archive Tab */}
            {activeTab === 'archive' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pastList.map((trip, idx) => (
                  <div key={trip.id} className="glass-panel p-5 rounded-lg flex flex-col gap-3 animate-fadeInUp shadow-sm">
                    <div className="h-40 rounded overflow-hidden">
                      <img src={trip.posterImg} alt={trip.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <div>
                        <strong className="block text-sm font-semibold">{trip.title}</strong>
                        <span className="text-[10px] text-neutral-400">{trip.dates}</span>
                      </div>
                      <Button variant="secondary" className="p-2" onClick={() => handleOpenArchive(idx)} icon={<Download className="w-4 h-4" />} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="glass-panel p-6 sm:p-8 rounded-lg max-w-xl animate-fadeInUp flex flex-col gap-6">
                <div>
                  <h3 className="font-header text-lg font-bold mb-4">Notification Rules</h3>
                  <div className="flex flex-col gap-3.5 text-xs text-neutral-700 dark:text-neutral-300">
                    {[
                      { key: 'emailAlerts', label: 'Email itinerary syncs and cost splits' },
                      { key: 'smsAlerts', label: 'SMS text driving route reminders' },
                      { key: 'weatherAlerts', label: 'Real-time weather canopy warning notifications' }
                    ].map(rule => (
                      <label key={rule.key} className="flex items-center gap-3 cursor-pointer select-none">
                        <input 
                          type="checkbox"
                          checked={notificationSettings[rule.key as keyof typeof notificationSettings]}
                          onChange={() => setNotificationSettings({
                            ...notificationSettings,
                            [rule.key]: !notificationSettings[rule.key as keyof typeof notificationSettings]
                          })}
                          className="w-4 h-4 accent-forest-green"
                        />
                        <span>{rule.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-neutral-200/50 dark:border-neutral-800/50 pt-5 flex justify-end">
                  <Button variant="primary" onClick={handleSaveSettings}>
                    Save Settings
                  </Button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

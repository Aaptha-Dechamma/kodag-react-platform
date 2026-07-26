import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Trip } from '../types';
import { Button } from '../components/Button';

interface PlanProps {
  onPlanComplete: (trip: Trip) => void;
}

export const Plan: React.FC<PlanProps> = ({ onPlanComplete }) => {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<Trip>({
    arrivalDate: '2026-10-12',
    departureDate: '2026-10-15',
    daysCount: 4,
    travelType: 'Couple',
    budget: 'Moderate',
    interests: ['trekking', 'coffee-tours'],
    transport: 'Self Drive',
    stayPref: 'Coffee Estate Stay',
    requirements: [],
    customNotes: ''
  });

  const progressPercent = (step / 4) * 100;

  const updateDraft = (key: keyof Trip, val: any) => {
    setDraft(prev => ({ ...prev, [key]: val }));
  };

  const toggleInterest = (id: string) => {
    setDraft(prev => {
      const interests = [...prev.interests];
      const idx = interests.indexOf(id);
      if (idx > -1) {
        interests.splice(idx, 1);
      } else {
        interests.push(id);
      }
      return { ...prev, interests };
    });
  };

  const toggleRequirement = (id: string) => {
    setDraft(prev => {
      const requirements = [...prev.requirements];
      const idx = requirements.indexOf(id);
      if (idx > -1) {
        requirements.splice(idx, 1);
      } else {
        requirements.push(id);
      }
      return { ...prev, requirements };
    });
  };

  const handleNext = () => {
    if (step < 4) setStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    onPlanComplete(draft);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Tailor Your Escape</span>
        <h2 className="font-header text-4xl font-bold">Plan My Trip</h2>
        <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">
          Answer a few questions to build your personalized, weather-responsive itinerary.
        </p>
      </div>

      {/* Planner Box */}
      <div className="max-w-2xl w-full mx-auto glass-panel p-8 sm:p-12 rounded-lg shadow-xl animate-fadeInUp">
        
        {/* Progress Bar */}
        <div className="flex flex-col gap-3 mb-10">
          <div className="flex justify-between text-xs uppercase tracking-wider text-neutral-400 font-semibold font-header">
            <span>Step {step} of 4</span>
            <span>
              {step === 1 && 'Dates & Group size'}
              {step === 2 && 'Spending style'}
              {step === 3 && 'Interests'}
              {step === 4 && 'Lodging & Options'}
            </span>
          </div>
          <div className="h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-forest-green dark:bg-[#3ed175] transition-all duration-350" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        <form onSubmit={e => e.preventDefault()}>
          {/* Step 1: Dates & Group */}
          {step === 1 && (
            <div className="flex flex-col gap-6 animate-fadeInUp">
              <h3 className="font-header text-2xl font-semibold">When are you traveling?</h3>
              <p className="text-xs text-neutral-400">Tell us when you plan to experience the mist of Coorg and who is coming along.</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Arrival Date</label>
                  <input 
                    type="date" 
                    value={draft.arrivalDate} 
                    onChange={e => updateDraft('arrivalDate', e.target.value)}
                    className="w-full p-3.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none focus:border-forest-green text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Departure Date</label>
                  <input 
                    type="date" 
                    value={draft.departureDate} 
                    onChange={e => updateDraft('departureDate', e.target.value)}
                    className="w-full p-3.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none focus:border-forest-green text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">How many days?</label>
                <input 
                  type="number" 
                  min="1" 
                  max="10" 
                  value={draft.daysCount} 
                  onChange={e => updateDraft('daysCount', parseInt(e.target.value) || 1)}
                  className="w-full p-3.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none focus:border-forest-green text-sm"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Who is traveling with you?</label>
                <div className="grid grid-cols-2 gap-4">
                  {(['Solo', 'Couple', 'Friends', 'Family'] as const).map(type => (
                    <div 
                      key={type}
                      onClick={() => updateDraft('travelType', type)}
                      className={`p-4 rounded-md border cursor-pointer flex flex-col gap-1 transition-all ${
                        draft.travelType === type 
                          ? 'border-forest-green bg-forest-green/5 dark:border-[#3ed175] dark:bg-[#3ed175]/5' 
                          : 'border-neutral-200/50 dark:border-neutral-800/50 bg-white/30 dark:bg-black/10 hover:border-neutral-400'
                      }`}
                    >
                      <h4 className="font-semibold text-sm">{type}</h4>
                      <p className="text-[10px] text-neutral-400">
                        {type === 'Solo' && 'Exploring the hills solo'}
                        {type === 'Couple' && 'A quiet getaway for two'}
                        {type === 'Friends' && 'Adventure with buddies'}
                        {type === 'Family' && 'Memories for all generations'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Budget & Transport */}
          {step === 2 && (
            <div className="flex flex-col gap-6 animate-fadeInUp">
              <h3 className="font-header text-2xl font-semibold">Budget & Transport</h3>
              <p className="text-xs text-neutral-400">Select your preferred spending style and transport mode to coordinate routes.</p>
              
              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Budget Tier</label>
                <div className="grid grid-cols-3 gap-4">
                  {(['Budget', 'Moderate', 'Luxury'] as const).map(tier => (
                    <div 
                      key={tier}
                      onClick={() => updateDraft('budget', tier)}
                      className={`p-4 rounded-md border cursor-pointer flex flex-col gap-1 transition-all ${
                        draft.budget === tier 
                          ? 'border-forest-green bg-forest-green/5 dark:border-[#3ed175] dark:bg-[#3ed175]/5' 
                          : 'border-neutral-200/50 dark:border-neutral-800/50 bg-white/30 dark:bg-black/10 hover:border-neutral-400'
                      }`}
                    >
                      <h4 className="font-semibold text-sm">{tier}</h4>
                      <p className="text-[10px] text-neutral-400">
                        {tier === 'Budget' && '₹2k-4k / day'}
                        {tier === 'Moderate' && '₹5k-10k / day'}
                        {tier === 'Luxury' && '₹12k+ / day'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Transportation Mode</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Self Drive', 'Private Taxi', 'Jeep Rentals', 'Public Bus'].map(mode => (
                    <div 
                      key={mode}
                      onClick={() => updateDraft('transport', mode)}
                      className={`p-4 rounded-md border cursor-pointer text-center font-semibold text-sm transition-all ${
                        draft.transport === mode 
                          ? 'border-forest-green bg-forest-green/5 dark:border-[#3ed175] dark:bg-[#3ed175]/5' 
                          : 'border-neutral-200/50 dark:border-neutral-800/50 bg-white/30 dark:bg-black/10 hover:border-neutral-400'
                      }`}
                    >
                      {mode}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Interests & Stay Pref */}
          {step === 3 && (
            <div className="flex flex-col gap-6 animate-fadeInUp">
              <h3 className="font-header text-2xl font-semibold">What are your interests?</h3>
              <p className="text-xs text-neutral-400">Select the activities that excite you. KODAG uses these to compile day itineraries.</p>
              
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'trekking', name: '⛰️ Trekking' },
                  { id: 'waterfalls', name: '🌊 Waterfalls' },
                  { id: 'coffee-tours', name: '☕ Coffee plantation' },
                  { id: 'heritage', name: '🏛️ Heritage' },
                  { id: 'cuisine', name: '🍲 Kodava food' },
                  { id: 'wildlife', name: '🐘 Wildlife' },
                  { id: 'scenic-drives', name: '🚗 Scenic drives' }
                ].map(item => {
                  const isSelected = draft.interests.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => toggleInterest(item.id)}
                      className={`px-4 py-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-forest-green dark:bg-[#3ed175] border-forest-green dark:border-[#3ed175] text-white dark:text-[#0a0e0b]' 
                          : 'bg-white/30 dark:bg-black/10 border-neutral-200/50 dark:border-neutral-800/50 text-neutral-500 dark:text-neutral-400 hover:border-neutral-400'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Stay Preference</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Homestay', 'Coffee Estate Stay', 'Villa', 'Eco Resort'].map(stay => (
                    <div 
                      key={stay}
                      onClick={() => updateDraft('stayPref', stay)}
                      className={`p-4 rounded-md border cursor-pointer text-center font-semibold text-sm transition-all ${
                        draft.stayPref === stay 
                          ? 'border-forest-green bg-forest-green/5 dark:border-[#3ed175] dark:bg-[#3ed175]/5' 
                          : 'border-neutral-200/50 dark:border-neutral-800/50 bg-white/30 dark:bg-black/10 hover:border-neutral-400'
                      }`}
                    >
                      {stay}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Special Reqs & Notes */}
          {step === 4 && (
            <div className="flex flex-col gap-6 animate-fadeInUp">
              <h3 className="font-header text-2xl font-semibold">Special Requirements</h3>
              <p className="text-xs text-neutral-400">Add any accessibility requirements or custom requests to refine your bookings.</p>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'veg', name: '🥬 Vegetarian food only' },
                  { id: 'pet', name: '🐕 Pet friendly stays' },
                  { id: 'senior', name: '👴 Senior friendly access' },
                  { id: 'wifi', name: '💻 High-speed Wi-Fi' }
                ].map(req => {
                  const isSelected = draft.requirements.includes(req.id);
                  return (
                    <button
                      type="button"
                      key={req.id}
                      onClick={() => toggleRequirement(req.id)}
                      className={`px-4 py-3.5 rounded-md border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-forest-green bg-forest-green/5 dark:border-[#3ed175] dark:bg-[#3ed175]/5' 
                          : 'bg-white/30 dark:bg-black/10 border-neutral-200/50 dark:border-neutral-800/50 text-neutral-500 dark:text-neutral-400 hover:border-neutral-400'
                      }`}
                    >
                      <span>{req.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-forest-green dark:text-[#3ed175]" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 uppercase">Special Requests / Custom notes</label>
                <textarea 
                  value={draft.customNotes}
                  onChange={e => updateDraft('customNotes', e.target.value)}
                  style={{ height: '100px', resize: 'none' }}
                  className="w-full p-3.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none focus:border-forest-green text-sm"
                  placeholder="E.g., We would love to experience a local bonfire night, or we prefer rooms with mountain views..."
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-neutral-200/50 dark:border-neutral-800/50">
            {step > 1 ? (
              <Button variant="secondary" onClick={handleBack} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
            ) : <div />}

            {step < 4 ? (
              <Button variant="primary" onClick={handleNext} className="ml-auto">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button 
                variant="accent" 
                onClick={handleSubmit} 
                className="ml-auto"
                style={{ backgroundColor: 'var(--color-accent-gold)', borderColor: 'var(--color-accent-gold)' }}
              >
                Search Verified Stays
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

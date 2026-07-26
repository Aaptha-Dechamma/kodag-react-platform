import React, { useState, useEffect, useRef } from 'react';
import { Users, Copy, Plus, Send, Check, AlertCircle, Bell, Clock, Award } from 'lucide-react';
import { Trip, ChatMessage, GroupExpense, ChecklistItem } from '../types';
import { Button } from '../components/Button';

interface CollaborateProps {
  currentTrip: Trip | null;
  onNavigate: (view: string) => void;
  onShowToast: (msg: string) => void;
}

export const Collaborate: React.FC<CollaborateProps> = ({
  currentTrip,
  onNavigate,
  onShowToast
}) => {
  // Chat Room state
  const [chat, setChat] = useState<ChatMessage[]>([
    { sender: "Alex", bubble: "Has anyone booked the Mandalpatti jeep? I heard sunrise is best.", time: "10:15 AM" },
    { sender: "Sarah", bubble: "I added the Wheel Café to Day 2, their croissants look amazing!", time: "10:20 AM" },
    { sender: "System", bubble: "Alex voted for Mandalpatti Peak.", time: "10:25 AM" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Group Expenses Splitter
  const [expenses, setExpenses] = useState<GroupExpense[]>([
    { id: 1, label: "Jeep Safari (Mandalpatti)", paidBy: "Alex", amount: 3500 },
    { id: 2, label: "Ainmane Coffee & Snacks", paidBy: "Sarah", amount: 950 },
    { id: 3, label: "Dubare Entry Tickets", paidBy: "You", amount: 600 }
  ]);
  const [maxBudget, setMaxBudget] = useState(15000);

  // Shared Packing Checklist
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: 1, label: " Leeches / Leech socks", checked: true },
    { id: 2, label: " Umbrella / Raincoat", checked: true },
    { id: 3, label: " Comfortable trekking shoes", checked: false },
    { id: 4, label: " Multi-plug adapters", checked: false },
    { id: 5, label: " Camera & Chargers", checked: true }
  ]);
  const [newCheckItem, setNewCheckItem] = useState("");

  // Activity Voting Card Proposals
  const [proposals, setProposals] = useState([
    { id: 1, title: "Sunrise Safari to Mandalpatti Peak", votes: 2, voters: ["Alex", "You"] },
    { id: 2, title: "Class II River Rafting Barapole", votes: 1, voters: ["Sarah"] },
    { id: 3, title: "Pandi Curry Cooking Masterclass", votes: 3, voters: ["Alex", "Sarah", "You"] }
  ]);

  // Real-Time Group Notification Center Logs
  const [notifications, setNotifications] = useState([
    { id: 1, msg: "Sarah update: marked umbrella checkoff", time: "5m ago" },
    { id: 2, msg: "Alex added expense: Jeep Safari (₹3,500)", time: "12m ago" },
    { id: 3, msg: "Sarah proposed Pandi Curry Masterclass", time: "1h ago" }
  ]);

  // Timer State (Countdown to trip date)
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 12, minutes: 30 });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  // Simulated countdown interval
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1 };
        if (prev.hours > 0) return { days: prev.days, hours: prev.hours - 1, minutes: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  if (!currentTrip) {
    return (
      <div className="max-w-7xl w-full mx-auto px-6 py-20 text-center flex flex-col items-center justify-center gap-6 animate-fadeIn">
        <Users className="w-16 h-16 text-neutral-400" />
        <h2 className="font-header text-3xl font-bold">No Active Trip</h2>
        <p className="text-sm text-neutral-500 max-w-md">Start planning your escape first to unlock group collaboration tools.</p>
        <Button variant="primary" onClick={() => onNavigate('plan')}>Plan a Trip</Button>
      </div>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://kodag.co/trip/sh92m-kd98");
    onShowToast("Trip share link copied to clipboard!");
  };

  const handleAddExpense = () => {
    const label = prompt("Enter expense item label (e.g., Coffee tour):");
    if (!label) return;
    const amountStr = prompt("Enter amount in ₹:");
    const amount = parseInt(amountStr || '0');
    if (isNaN(amount) || amount <= 0) return;

    setExpenses(prev => [...prev, { id: Date.now(), label, paidBy: "You", amount }]);
    setChat(prev => [...prev, { sender: "System", bubble: `You logged expense "${label}": ₹${amount}`, time: "Just now" }]);
    setNotifications(prev => [{ id: Date.now(), msg: `You logged expense: ${label} (₹${amount})`, time: "Just now" }, ...prev]);
    onShowToast(`Logged cost of ₹${amount} for "${label}"`);
  };

  const handleToggleCheck = (id: number) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        const next = !item.checked;
        setNotifications(prevNot => [{ id: Date.now(), msg: `You checked ${next ? 'ON' : 'OFF'} "${item.label.trim()}"`, time: "Just now" }, ...prevNot]);
        return { ...item, checked: next };
      }
      return item;
    }));
  };

  const handleAddCheckItem = () => {
    if (!newCheckItem.trim()) return;
    setChecklist(prev => [...prev, { id: Date.now(), label: ' ' + newCheckItem, checked: false }]);
    setNotifications(prev => [{ id: Date.now(), msg: `You added packing item "${newCheckItem}"`, time: "Just now" }, ...prev]);
    setNewCheckItem("");
  };

  const handleVote = (id: number) => {
    setProposals(prev => prev.map(p => {
      if (p.id === id) {
        const hasVoted = p.voters.includes("You");
        const voters = hasVoted ? p.voters.filter(v => v !== "You") : [...p.voters, "You"];
        const votes = voters.length;
        
        // Push update to chat
        setChat(c => [...c, { sender: "System", bubble: `You ${hasVoted ? 'removed vote from' : 'voted for'} "${p.title}"`, time: "Just now" }]);
        setNotifications(n => [{ id: Date.now(), msg: `You voted for "${p.title}"`, time: "Just now" }, ...n]);
        
        return { ...p, votes, voters };
      }
      return p;
    }));
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChat(prev => [...prev, { sender: "You", bubble: chatInput, time: timeString }]);
    setChatInput("");

    // Simulate response after 2 seconds
    setTimeout(() => {
      setChat(prev => [...prev, { sender: "Alex", bubble: "Sounds like a solid plan. I am down!", time: timeString }]);
      onShowToast("New chat message from Alex");
    }, 1800);
  };

  // Split calculations
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const share = Math.round(totalSpent / 3);
  const budgetPercentage = Math.min((totalSpent / maxBudget) * 100, 100);

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      
      {/* Group Stats Strip (Timer & Invite Link) */}
      <div className="glass-panel p-6 sm:p-8 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-6 mb-12 animate-fadeInUp shadow-sm">
        <div className="flex items-center gap-4">
          <Clock className="w-10 h-10 text-accent-gold" />
          <div>
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Trip Countdown</span>
            <div className="flex items-center gap-2 font-header text-lg sm:text-2xl font-bold">
              <span>{timeLeft.days} Days</span> : 
              <span>{timeLeft.hours} Hrs</span> : 
              <span>{timeLeft.minutes} Mins</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <input 
            type="text" 
            readOnly 
            value="https://kodag.co/trip/sh92m-kd98"
            className="p-3 px-4 border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/50 dark:bg-black/20 text-xs rounded-md w-full sm:w-44 select-all outline-none"
          />
          <button 
            onClick={handleCopyLink}
            className="p-3 px-4 bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] rounded-md transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Copy Invite
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Column 1 (Logistics, Voting, Checklists) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Shared Itinerary Highlights */}
          <div className="glass-panel p-6 sm:p-8 rounded-lg animate-fadeInUp">
            <h3 className="font-header text-xl font-bold mb-1">Shared Itinerary</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6">Brief snapshot of schedules sync'd with group.</p>

            <div className="flex flex-col gap-4">
              {currentTrip.itinerary?.map(day => (
                <div key={day.day} className="p-4 bg-neutral-100/30 dark:bg-neutral-900/20 border-l-4 border-forest-green dark:border-[#3ed175] rounded flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <strong className="text-xs font-bold text-accent-gold block uppercase font-header">Day {day.day} • {day.title}</strong>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{day.morning.title} → {day.afternoon.title}</span>
                  </div>
                  <span className={`text-[10px] px-2.5 py-1 rounded font-bold uppercase ${day.isRainy ? 'bg-blue-100 text-blue-500' : 'bg-amber-100 text-amber-500'}`}>
                    {day.isRainy ? '🌧️ Rainy Route' : '☀️ Sunny Route'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Voting Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-lg animate-fadeInUp">
            <h3 className="font-header text-xl font-bold mb-1">Activity Proposals Voting</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6">Suggest and vote on optional trip excursions.</p>

            <div className="flex flex-col gap-4">
              {proposals.map(prop => {
                const hasVoted = prop.voters.includes("You");
                const percentage = Math.round((prop.votes / 3) * 100);
                return (
                  <div key={prop.id} className="p-5 bg-neutral-100/50 dark:bg-neutral-900/30 rounded-md border border-neutral-200/20 dark:border-neutral-800/20 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <strong className="text-sm font-semibold">{prop.title}</strong>
                        <span className="text-[10px] text-neutral-400 block mt-0.5">Voted by: {prop.voters.join(', ')}</span>
                      </div>
                      <button 
                        onClick={() => handleVote(prop.id)}
                        className={`px-3 py-1.5 rounded text-[10px] font-semibold transition-all cursor-pointer ${
                          hasVoted 
                            ? 'bg-forest-green text-white dark:bg-[#3ed175] dark:text-[#0a0e0b]'
                            : 'bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50'
                        }`}
                      >
                        {hasVoted ? '✓ Upvoted' : '▲ Upvote'}
                      </button>
                    </div>
                    {/* Progress Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-grow h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-forest-green dark:bg-[#3ed175]" style={{ width: `${percentage}%` }}></div>
                      </div>
                      <span className="text-[10px] font-bold text-neutral-400">{percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Packing Checklist */}
          <div className="glass-panel p-6 sm:p-8 rounded-lg animate-fadeInUp">
            <h3 className="font-header text-xl font-bold mb-1">Shared Packing Checklist</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6">Coordinate luggage prep in real-time.</p>

            <div className="flex flex-col gap-3.5">
              {checklist.map(item => (
                <label key={item.id} className="flex items-center gap-3 text-sm cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={item.checked} 
                    onChange={() => handleToggleCheck(item.id)}
                    className="w-4 h-4 accent-forest-green dark:accent-[#3ed175] cursor-pointer"
                  />
                  <span className={`${item.checked ? 'line-through text-neutral-400 dark:text-neutral-500' : 'text-neutral-800 dark:text-neutral-200'}`}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>

            <div className="flex gap-2 mt-6 max-w-sm">
              <input 
                type="text" 
                value={newCheckItem}
                onChange={e => setNewCheckItem(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddCheckItem()}
                className="flex-grow p-2.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
                placeholder="E.g., Bug spray, Leech protection..."
              />
              <button 
                onClick={handleAddCheckItem}
                className="px-4 py-2.5 bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] text-xs font-semibold rounded-md cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Column 2 (Finance, discussion & updates) */}
        <div className="flex flex-col gap-8">
          
          {/* Budget & Expense Splitter */}
          <div className="glass-panel p-6 rounded-lg animate-fadeInUp">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-header text-lg font-bold">Budget & Expense Splitter</h3>
                <p className="text-xs text-neutral-400">Total Spent vs max budget limit.</p>
              </div>
              <Button variant="secondary" onClick={handleAddExpense} className="px-3.5 py-2 text-xs" icon={<Plus className="w-3.5 h-3.5" />}>
                Log Expense
              </Button>
            </div>

            {/* Budget Gauge */}
            <div className="flex flex-col gap-2 mb-6 text-xs">
              <div className="flex justify-between text-[11px] font-bold text-neutral-400">
                <span>Budget Spent: ₹{totalSpent}</span>
                <span>Max: ₹{maxBudget}</span>
              </div>
              <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all ${budgetPercentage > 85 ? 'bg-red-500' : 'bg-forest-green dark:bg-[#3ed175]'}`} 
                  style={{ width: `${budgetPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {expenses.map(e => (
                <div key={e.id} className="flex justify-between p-3 bg-neutral-100/50 dark:bg-neutral-900/30 rounded text-xs">
                  <div>
                    <strong>{e.label}</strong>
                    <span className="text-[10px] text-neutral-400 block">Paid by {e.paidBy}</span>
                  </div>
                  <strong className="text-neutral-800 dark:text-neutral-200">₹{e.amount}</strong>
                </div>
              ))}
            </div>

            <hr className="border-neutral-200/50 dark:border-neutral-800/50 my-4" />
            <div className="bg-neutral-100/50 dark:bg-neutral-900/50 p-4 rounded text-xs flex flex-col gap-2">
              <div className="flex justify-between"><span>Total Spent:</span><strong>₹{totalSpent}</strong></div>
              <div className="flex justify-between"><span>Share / Traveler:</span><strong>₹{share}</strong></div>
              <div className="flex justify-between border-t border-neutral-200/20 pt-2 text-forest-green dark:text-[#3ed175] font-semibold">
                <span>You owe:</span>
                <span>{share - 600 < 0 ? 'Settled' : `₹${share - 600} to Alex`}</span>
              </div>
            </div>
          </div>

          {/* Group Discussion Board */}
          <div className="glass-panel rounded-lg flex flex-col justify-between h-[380px] overflow-hidden">
            <div className="p-4 border-b border-neutral-200/50 dark:border-neutral-800/50 flex justify-between items-center">
              <h3 className="font-header text-sm font-bold">💬 Group Discussion</h3>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block animate-ping"></span>
            </div>

            <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3.5 text-[11px] leading-relaxed">
              {chat.map((msg, i) => (
                <div key={i} className={`flex flex-col gap-0.5 max-w-[85%] ${msg.sender === 'You' ? 'self-end' : 'self-start'}`}>
                  <span className="text-[9px] text-neutral-400 font-semibold">{msg.sender} • {msg.time}</span>
                  <div className={`p-3 rounded-lg ${
                    msg.sender === 'You'
                      ? 'bg-forest-green text-white rounded-br-none dark:bg-[#3ed175] dark:text-[#0a0e0b]'
                      : 'bg-neutral-100 dark:bg-neutral-900/60 text-neutral-800 dark:text-neutral-200 rounded-bl-none'
                  }`}>
                    {msg.bubble}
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
                onKeyDown={e => e.key === 'Enter' && handleSendChat()}
                className="flex-grow p-2.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded outline-none text-xs"
                placeholder="Write a message..."
              />
              <button 
                onClick={handleSendChat}
                className="p-2.5 bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] rounded transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Group Updates & Notification Log */}
          <div className="glass-panel p-5 rounded-lg">
            <h3 className="font-header text-sm font-bold mb-4 flex items-center gap-1.5"><Bell className="w-4 h-4 text-accent-gold" /> System Activity Logs</h3>
            <div className="flex flex-col gap-3">
              {notifications.map(n => (
                <div key={n.id} className="flex justify-between items-start text-[10px] text-neutral-500 border-b border-neutral-100 dark:border-neutral-900 pb-2 last:border-0 last:pb-0">
                  <span className="leading-tight">{n.msg}</span>
                  <span className="text-neutral-400 whitespace-nowrap ml-2">{n.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

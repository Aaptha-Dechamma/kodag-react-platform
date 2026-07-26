import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { isFirebaseMock } from '../services/firebase';
import { Button } from '../components/Button';
import { Plus, Trash2, Edit2, Database, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { Modal } from '../components/Modal';

interface AdminProps {
  onShowToast: (msg: string) => void;
}

export const Admin: React.FC<AdminProps> = ({ onShowToast }) => {
  const collections = [
    { id: 'Users', label: '👥 Users' },
    { id: 'Destinations', label: '📍 Destinations' },
    { id: 'Stays', label: '🏨 Stays' },
    { id: 'Experiences', label: '🛶 Experiences' },
    { id: 'Restaurants', label: '🍲 Restaurants' },
    { id: 'Cafes', label: '☕ Cafés' },
    { id: 'Events', label: '🎉 Events' },
    { id: 'Bookings', label: '🎫 Bookings' },
    { id: 'Reviews', label: '⭐ Reviews' },
    { id: 'CommunityPosts', label: '📝 Community Posts' },
    { id: 'TravelAlerts', label: '🚨 Travel Alerts' },
    { id: 'JourneyArchives', label: '📜 Journey Archives' }
  ];

  const [activeCollection, setActiveCollection] = useState('Destinations');
  const [items, setItems] = useState<any[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formFields, setFormFields] = useState<any>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch items when activeCollection changes
  useEffect(() => {
    fetchItems();
  }, [activeCollection]);

  const fetchItems = async () => {
    const list = await db.get(activeCollection);
    setItems(list);
  };

  const handleAddField = (key: string, val: any) => {
    setFormFields((prev: any) => ({ ...prev, [key]: val }));
  };

  const openAddForm = () => {
    setEditingId(null);
    // Initialize default fields based on active collection
    let defaults: any = {};
    if (activeCollection === 'Destinations') {
      defaults = { name: "", category: "waterfalls", description: "", img: "", entryFee: "Free", openingHours: "09:00 AM - 05:00 PM", bestTimeToVisit: "Monsoons", travelTips: "", nearbyCafes: "", nearbyRestaurants: "", nearbyAttractions: "" };
    } else if (activeCollection === 'Stays') {
      defaults = { name: "", type: "Homestay", category: "Homestay", host: "", price: 4000, rating: 4.5, reviews: 10, img: "", description: "", amenities: "", nearbyAttractions: "", nearbyCafes: "", nearbyExperiences: "", tags: "" };
    } else if (activeCollection === 'Experiences') {
      defaults = { name: "", category: "Coffee Tasting", price: 500, duration: "2 Hours", img: "", description: "" };
    } else if (activeCollection === 'Restaurants' || activeCollection === 'Cafes') {
      defaults = { name: "", specialty: "", priceRange: "Moderate", rating: 4.5 };
    } else if (activeCollection === 'TravelAlerts') {
      defaults = { type: "weather", message: "" };
    } else if (activeCollection === 'Users') {
      defaults = { name: "", email: "", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80", role: "explorer" };
    } else {
      defaults = { title: "", content: "" };
    }
    setFormFields(defaults);
    setIsFormOpen(true);
  };

  const openEditForm = (item: any) => {
    setEditingId(item.id);
    // Deep copy fields
    const fields = { ...item };
    
    // Convert arrays back to comma separated strings for ease of edit
    ['amenities', 'nearbyAttractions', 'nearbyCafes', 'nearbyExperiences', 'tags', 'travelTips', 'nearbyRestaurants'].forEach(arrKey => {
      if (Array.isArray(fields[arrKey])) {
        fields[arrKey] = fields[arrKey].join(', ');
      }
    });
    
    setFormFields(fields);
    setIsFormOpen(true);
  };

  const handleSave = async () => {
    const payload = { ...formFields };

    // Format fields that should be arrays
    ['amenities', 'nearbyAttractions', 'nearbyCafes', 'nearbyExperiences', 'tags', 'travelTips', 'nearbyRestaurants'].forEach(arrKey => {
      if (typeof payload[arrKey] === 'string') {
        payload[arrKey] = payload[arrKey].split(',').map((s: string) => s.trim()).filter((s: string) => s.length > 0);
      }
    });

    // Handle nested structs
    if (activeCollection === 'Destinations') {
      payload.gallery = [payload.img];
      payload.coordinates = payload.coordinates || { lat: 12.4208, lng: 75.7410 };
      payload.weatherAdvice = payload.weatherAdvice || { sunny: "Beautiful views", rainy: "Fascinating mist" };
    }
    if (activeCollection === 'Stays') {
      payload.coordinates = payload.coordinates || { lat: 12.4208, lng: 75.7410 };
    }

    try {
      if (editingId) {
        // Edit document
        await db.update(activeCollection, editingId, payload);
        onShowToast(`Updated record in ${activeCollection}`);
      } else {
        // Insert new document
        await db.save(activeCollection, payload);
        onShowToast(`Created new record in ${activeCollection}`);
      }
      setIsFormOpen(false);
      fetchItems();
    } catch (err) {
      console.error(err);
      onShowToast("Error saving record to database.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm(`Are you sure you want to delete this record from ${activeCollection}?`)) {
      await db.delete(activeCollection, id);
      onShowToast(`Deleted record from ${activeCollection}`);
      fetchItems();
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      {/* Analytics Banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { lbl: "Total Collections", val: collections.length.toString(), icon: <Database className="text-forest-green dark:text-[#3ed175]" /> },
          { lbl: "Database Engine", val: isFirebaseMock ? "LocalStorage Fallback" : "Firebase Firestore", icon: <Sparkles className="text-accent-gold" /> },
          { lbl: "Active Records", val: items.length.toString(), icon: <Plus className="text-blue-500" /> },
          { lbl: "System Status", val: "Operational ✅", icon: <Check className="text-emerald-500" /> }
        ].map(card => (
          <div key={card.lbl} className="glass-panel p-5 rounded-lg flex items-center justify-between shadow-sm animate-fadeInUp">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">{card.lbl}</span>
              <span className="font-header text-xl font-bold">{card.val}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-900/60 flex items-center justify-center">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Collections Sidebar */}
        <div className="flex flex-col gap-2 bg-white/50 dark:bg-black/10 p-4 rounded-lg border border-neutral-200/50 dark:border-neutral-800/50 h-fit">
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest px-3 mb-2 block">
            Firestore Nodes
          </span>
          {collections.map(col => (
            <button
              key={col.id}
              onClick={() => setActiveCollection(col.id)}
              className={`p-3 rounded text-left text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeCollection === col.id
                  ? 'bg-forest-green dark:bg-[#3ed175] text-white dark:text-[#0a0e0b] shadow'
                  : 'text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>

        {/* Console Workspace */}
        <div className="lg:col-span-3 glass-panel p-6 sm:p-8 rounded-lg flex flex-col gap-6 animate-fadeInUp">
          <div className="flex justify-between items-center border-b border-neutral-200/50 dark:border-neutral-800/50 pb-5">
            <div>
              <h3 className="font-header text-2xl font-bold">{activeCollection} Records</h3>
              <p className="text-xs text-neutral-400 mt-1">Add, update, or remove entries in your database collection.</p>
            </div>
            <Button variant="primary" onClick={openAddForm} icon={<Plus className="w-4 h-4" />}>
              Add Record
            </Button>
          </div>

          {/* Records Table */}
          <div className="overflow-x-auto">
            {items.length === 0 ? (
              <div className="text-center py-12 text-xs text-neutral-400">
                No documents found in this collection. Click 'Add Record' to insert one.
              </div>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200/50 dark:border-neutral-800/50 text-neutral-400 uppercase tracking-wider font-semibold">
                    <th className="py-3.5 px-4">Document ID</th>
                    <th className="py-3.5 px-4">Title / Name</th>
                    <th className="py-3.5 px-4">Details</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id} className="border-b border-neutral-200/30 dark:border-neutral-800/30 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/30">
                      <td className="py-4 px-4 font-mono text-[10px] text-neutral-400 select-all">{item.id}</td>
                      <td className="py-4 px-4 font-semibold text-neutral-800 dark:text-neutral-200">
                        {item.name || item.title || item.label || item.message || "Unnamed Document"}
                      </td>
                      <td className="py-4 px-4 text-neutral-500 max-w-[200px] truncate">
                        {item.description || item.specialty || item.role || item.dates || item.email || "No summary field"}
                      </td>
                      <td className="py-4 px-4 text-right flex justify-end gap-2">
                        <button
                          onClick={() => openEditForm(item)}
                          className="p-2 border border-neutral-200/50 dark:border-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded cursor-pointer"
                          title="Edit Document"
                        >
                          <Edit2 className="w-3.5 h-3.5 text-neutral-500" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 border border-red-500/20 hover:bg-red-500/5 rounded cursor-pointer"
                          title="Delete Document"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-red-500" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Insert / Edit Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingId ? `Edit Document (${editingId})` : `Add Record to ${activeCollection}`}
      >
        <div className="flex flex-col gap-5 text-xs text-neutral-800 dark:text-neutral-200 max-h-[70vh] overflow-y-auto pr-2">
          {Object.keys(formFields).map(key => {
            if (key === 'id') return null; // do not edit ID
            return (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">{key.replace(/([A-Z])/g, ' $1')}</label>
                <input
                  type={typeof formFields[key] === 'number' ? 'number' : 'text'}
                  value={formFields[key] || ""}
                  onChange={e => handleAddField(key, typeof formFields[key] === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
                  className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded outline-none"
                  placeholder={`E.g., enter value for ${key}`}
                />
              </div>
            );
          })}

          <div className="flex justify-end gap-3 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-5 mt-4">
            <Button variant="secondary" onClick={() => setIsFormOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSave}>Save Record</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

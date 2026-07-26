import React, { useState, useEffect } from 'react';
import { MessageSquare, Heart, Bookmark, Image as ImageIcon, Film, User, Star, MapPin } from 'lucide-react';
import { Story, Comment, Place } from '../types';
import { db } from '../services/db';
import { Button } from '../components/Button';

interface CommunityProps {
  onShowToast: (msg: string) => void;
  isLoggedIn: boolean;
  onTriggerAuth: (redirectView: string) => void;
}

export const Community: React.FC<CommunityProps> = ({
  onShowToast,
  isLoggedIn,
  onTriggerAuth
}) => {
  const [feed, setFeed] = useState<Story[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  
  // Followed travelers state
  const [followedTravelers, setFollowedTravelers] = useState<string[]>([]);

  // Publisher state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [attachedPhoto, setAttachedPhoto] = useState<string | null>(null);
  const [attachedVideo, setAttachedVideo] = useState<string | null>(null);
  const [recommendGem, setRecommendGem] = useState("");
  
  // Rating states for reviews
  const [reviewTarget, setReviewTarget] = useState<'none' | 'stay' | 'cafe' | 'experience'>('none');
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    fetchCommunityData();
  }, []);

  const fetchCommunityData = async () => {
    const stories = await db.get('CommunityPosts');
    setFeed(stories);
    const dests = await db.get('Destinations');
    setPlaces(dests);
  };

  const handleSimulatePhoto = () => {
    setAttachedPhoto("https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80");
    setAttachedVideo(null);
    onShowToast("Mock photo selected from local gallery!");
  };

  const handleSimulateVideo = () => {
    setAttachedVideo("https://assets.mixkit.co/videos/preview/mixkit-misty-mountains-in-the-morning-42512-large.mp4");
    setAttachedPhoto(null);
    onShowToast("Mock video segment selected!");
  };

  const handlePublish = async () => {
    if (!isLoggedIn) {
      onShowToast("Authentication required to share stories.");
      onTriggerAuth('community');
      return;
    }

    if (!title.trim() || !content.trim()) {
      alert("Please fill in both the title and story description.");
      return;
    }

    // Embed recommendation text if selected
    let storyContent = content;
    if (recommendGem) {
      storyContent += `\n\n💎 Recommended Hidden Gem: ${recommendGem}`;
    }
    if (reviewTarget !== 'none' && reviewName) {
      storyContent += `\n\n⭐ Review for ${reviewTarget} "${reviewName}": ${"★".repeat(reviewRating)} rating.`;
    }

    const newStory: Story = {
      id: 'story-' + Date.now(),
      author: "You",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
      title,
      content: storyContent,
      img: attachedPhoto || attachedVideo, // Mock uploader
      likes: 0,
      comments: [],
      saved: false,
      liked: false
    };

    await db.save('CommunityPosts', newStory);
    setTitle("");
    setContent("");
    setAttachedPhoto(null);
    setAttachedVideo(null);
    setRecommendGem("");
    setReviewTarget('none');
    setReviewName("");
    onShowToast("Story shared with the KODAG community!");
    fetchCommunityData();
  };

  const handleToggleLike = async (idx: number) => {
    const list = [...feed];
    const s = list[idx];
    const liked = !s.liked;
    const likes = liked ? s.likes + 1 : s.likes - 1;
    s.liked = liked;
    s.likes = likes;
    
    setFeed(list);
    await db.update('CommunityPosts', s.id, { liked, likes });
  };

  const handleToggleSave = async (idx: number) => {
    const list = [...feed];
    const s = list[idx];
    const saved = !s.saved;
    s.saved = saved;

    setFeed(list);
    await db.update('CommunityPosts', s.id, { saved });
    onShowToast(saved ? "Gem bookmarked to Saved Places!" : "Gem removed from bookmarks.");
  };

  const handleAddComment = async (idx: number) => {
    const inputKey = `story-${idx}`;
    const txt = commentInputs[inputKey];
    if (!txt?.trim()) return;

    const list = [...feed];
    const s = list[idx];
    const comments = [...s.comments, { user: "You", text: txt }];
    s.comments = comments;

    setFeed(list);
    await db.update('CommunityPosts', s.id, { comments });
    setCommentInputs(prev => ({ ...prev, [inputKey]: "" }));
    onShowToast("Comment posted!");
  };

  const handleFollowToggle = (author: string) => {
    if (!isLoggedIn) {
      onShowToast("Authentication required to follow travelers.");
      onTriggerAuth('community');
      return;
    }

    let list = [...followedTravelers];
    const idx = list.indexOf(author);
    if (idx > -1) {
      list.splice(idx, 1);
      onShowToast(`Unfollowed ${author}`);
    } else {
      list.push(author);
      onShowToast(`Followed ${author}!`);
    }
    setFollowedTravelers(list);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">Local Community</span>
        <h2 className="font-header text-4xl font-bold">KODAG Community Hub</h2>
        <p className="text-neutral-500 dark:text-neutral-400 mt-2 text-sm">
          Share your discoveries, read travelogues from other explorers, and bookmark hidden spots.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Feed column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Story Publisher box */}
          <div className="glass-panel p-6 rounded-lg flex flex-col gap-4 animate-fadeInUp">
            <h3 className="font-header text-lg font-bold">Share Your Coorg Experience</h3>
            <div className="flex gap-4">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                alt="Profile avatar"
                className="w-11 h-11 rounded-full object-cover hidden sm:block"
              />
              <div className="flex-grow flex flex-col gap-3">
                <input 
                  type="text" 
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full p-2.5 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs text-neutral-850 dark:text-neutral-100 font-semibold"
                  placeholder="Give your story a title (e.g. Cardamom estate walk)..."
                />
                <textarea 
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  className="w-full p-3 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs"
                  style={{ height: '90px', resize: 'none' }}
                  placeholder="Tell the community what made this moment special. Suggest hidden spots or tips..."
                />
                
                {/* Advanced: Recommend hidden gems and rate stays */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase text-neutral-400 font-bold flex items-center gap-1"><MapPin className="w-3 h-3" /> Recommend Gem</label>
                    <select
                      value={recommendGem}
                      onChange={e => setRecommendGem(e.target.value)}
                      className="p-2 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded text-[11px] outline-none"
                    >
                      <option value="">-- No Gem Recommendation --</option>
                      {places.filter(p => p.category === 'hidden-gems').map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase text-neutral-400 font-bold flex items-center gap-1"><Star className="w-3 h-3" /> Review Vendor</label>
                    <div className="flex gap-2">
                      <select
                        value={reviewTarget}
                        onChange={e => setReviewTarget(e.target.value as any)}
                        className="p-2 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded text-[11px] outline-none w-24"
                      >
                        <option value="none">None</option>
                        <option value="stay">Stay</option>
                        <option value="cafe">Cafe</option>
                        <option value="experience">Experience</option>
                      </select>
                      {reviewTarget !== 'none' && (
                        <input
                          type="text"
                          value={reviewName}
                          onChange={e => setReviewName(e.target.value)}
                          placeholder="Name"
                          className="p-2 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded text-[11px] outline-none flex-grow"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <div className="flex gap-4">
                    <button 
                      onClick={handleSimulatePhoto}
                      className="flex items-center gap-1 text-[11px] text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 font-semibold cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4 text-emerald-500" /> 
                      <span>{attachedPhoto ? 'Photo Added' : 'Add Photo'}</span>
                    </button>
                    <button 
                      onClick={handleSimulateVideo}
                      className="flex items-center gap-1 text-[11px] text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 font-semibold cursor-pointer"
                    >
                      <Film className="w-4 h-4 text-blue-500" /> 
                      <span>{attachedVideo ? 'Video Added' : 'Add Video'}</span>
                    </button>
                  </div>
                  <Button variant="primary" className="px-4.5 py-2 text-xs" onClick={handlePublish}>
                    Publish Story
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Feed List */}
          {feed.map((story, idx) => {
            const isFollowed = followedTravelers.includes(story.author);
            return (
              <div key={story.id} className="glass-panel p-6 sm:p-8 rounded-lg flex flex-col gap-4 animate-fadeInUp shadow-sm">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <img src={story.avatar} alt={story.author} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <span className="font-semibold text-sm block">{story.author}</span>
                      <span className="text-[10px] text-neutral-400">Active Explorer</span>
                    </div>
                  </div>

                  {story.author !== 'You' && (
                    <button
                      onClick={() => handleFollowToggle(story.author)}
                      className={`px-3 py-1 rounded-full text-[10px] font-semibold transition-all cursor-pointer ${
                        isFollowed 
                          ? 'bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400' 
                          : 'bg-forest-green text-white dark:bg-[#3ed175] dark:text-[#0a0e0b]'
                      }`}
                    >
                      {isFollowed ? 'Following' : '+ Follow'}
                    </button>
                  )}
                </div>

                <h3 className="font-header text-xl font-bold">{story.title}</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed whitespace-pre-line">{story.content}</p>
                
                {story.img && (
                  story.img.endsWith('.mp4') ? (
                    <div className="w-full h-80 rounded-md overflow-hidden bg-black relative">
                      <video src={story.img} controls className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <img src={story.img} alt={story.title} className="w-full max-h-96 object-cover rounded-md" />
                  )
                )}

                {/* Actions bar */}
                <div className="flex gap-6 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-3 text-xs text-neutral-400">
                  <button 
                    onClick={() => handleToggleLike(idx)}
                    className={`flex items-center gap-1.5 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer ${story.liked ? 'text-red-500 font-bold' : ''}`}
                  >
                    <Heart className={`w-4 h-4 ${story.liked ? 'fill-red-500 stroke-red-500' : ''}`} /> 
                    <span>Like ({story.likes})</span>
                  </button>
                  <button 
                    onClick={() => document.getElementById(`comm-input-${idx}`)?.focus()}
                    className="flex items-center gap-1.5 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" /> 
                    <span>Comments ({story.comments.length})</span>
                  </button>
                  <button 
                    onClick={() => handleToggleSave(idx)}
                    className={`flex items-center gap-1.5 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer ${story.saved ? 'text-accent-gold font-bold' : ''}`}
                  >
                    <Bookmark className={`w-4 h-4 ${story.saved ? 'fill-accent-gold stroke-accent-gold' : ''}`} /> 
                    <span>{story.saved ? 'Saved' : 'Save Gem'}</span>
                  </button>
                </div>

                {/* Comments block */}
                <div className="bg-neutral-100/50 dark:bg-neutral-900/40 p-4 rounded-md flex flex-col gap-3">
                  {story.comments.map((c, i) => (
                    <div key={i} className="text-xs">
                      <strong className="text-neutral-700 dark:text-neutral-300 font-semibold mr-1.5">{c.user}:</strong>
                      <span className="text-neutral-500 dark:text-neutral-400 leading-relaxed">{c.text}</span>
                    </div>
                  ))}
                  
                  <div className="flex gap-2 mt-2">
                    <input 
                      type="text" 
                      id={`comm-input-${idx}`}
                      value={commentInputs[`story-${idx}`] || ""}
                      onChange={e => setCommentInputs({ ...commentInputs, [`story-${idx}`]: e.target.value })}
                      onKeyDown={e => e.key === 'Enter' && handleAddComment(idx)}
                      className="flex-grow p-2 border border-neutral-200/50 dark:border-neutral-800/50 bg-white/50 dark:bg-black/20 rounded-md outline-none text-xs text-neutral-850 dark:text-neutral-100"
                      placeholder="Write a comment..."
                    />
                    <button 
                      onClick={() => handleAddComment(idx)}
                      className="px-3.5 py-2 bg-forest-green text-white dark:bg-[#3ed175] dark:text-[#0a0e0b] text-xs font-semibold rounded-md cursor-pointer"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-8 animate-fadeInUp">
          <div className="glass-panel p-6 rounded-lg">
            <h3 className="font-header text-lg font-bold mb-4">Trending Hashtags</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {['#CoffeeMornings', '#MandalpattiSunrise', '#PandiCurrySecrets', '#LeechProtection', '#KakkabeTrails'].map(tag => (
                <span key={tag} className="px-3.5 py-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-full text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-lg flex flex-col gap-4">
            <h3 className="font-header text-lg font-bold">Top Coorg Travelers</h3>
            <div className="flex flex-col gap-4">
              {[
                { name: "Rohan Sharma", stats: "14 stories • 2.4k likes", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=40&q=80" },
                { name: "Aisha Verma", stats: "8 stories • 1.9k likes", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=40&q=80" }
              ].map(user => (
                <div key={user.name} className="flex justify-between items-center">
                  <div className="flex gap-2.5 items-center">
                    <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <strong className="block text-xs font-semibold">{user.name}</strong>
                      <span className="text-[10px] text-neutral-400">{user.stats}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleFollowToggle(user.name)}
                    className="px-3 py-1 bg-forest-green text-white dark:bg-[#3ed175] dark:hover:bg-[#5ff597] dark:text-[#0a0e0b] text-[10px] font-semibold rounded-full cursor-pointer"
                  >
                    {followedTravelers.includes(user.name) ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, User } from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string) => void;
  theme: string;
  onToggleTheme: () => void;
  isLoggedIn: boolean;
  user: { name: string; email: string; avatar: string } | null;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
  isLoggedIn,
  user
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Explore', view: 'explore' },
    { name: 'Plan My Trip', view: 'plan' },
    { name: 'Stays', view: 'book' },
    { name: 'Experiences', view: 'explore', subTab: 'experiences' },
    { name: 'Culture Diary', view: 'explore', subTab: 'culture' },
    { name: 'Community', view: 'community' },
    { name: 'Dashboard', view: 'dashboard' },
    { name: 'Admin Console', view: 'admin' }
  ];

  const handleLinkClick = (view: string, subTab?: string) => {
    onNavigate(view);
    setIsOpen(false);
    
    // Broadcast subTab updates if applicable
    if (subTab) {
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('update-explore-tab', { detail: subTab }));
      }, 50);
    }
  };

  return (
    <header className={`fixed left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-7xl z-[1000] rounded-lg transition-all duration-500 glass-panel ${
      isScrolled ? 'top-3 py-3 px-6 shadow-lg' : 'top-6 py-5 px-8 shadow-md'
    }`}>
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => handleLinkClick('landing')} 
          className="flex flex-col line-height-[1.1] cursor-pointer animate-fadeIn"
        >
          <div className="font-header text-xl sm:text-2xl font-bold tracking-widest flex items-center gap-1.5">
            KODAG
            <span className="w-2 h-2 rounded-full bg-forest-green dark:bg-[#3ed175] inline-block animate-pulse"></span>
          </div>
          <span className="text-[9px] sm:text-[10px] tracking-wider text-neutral-500 dark:text-neutral-400 font-light font-header">
            THE SCOTLAND OF INDIA
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.view, link.subTab)}
              className={`text-sm font-medium transition-all relative py-1 cursor-pointer ${
                currentView === link.view 
                  ? 'text-neutral-900 dark:text-white font-semibold' 
                  : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              {link.name}
              {currentView === link.view && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-forest-green dark:bg-[#3ed175] rounded-full"></span>
              )}
            </button>
          ))}
        </nav>

        {/* Right Side Controls */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button 
            onClick={onToggleTheme} 
            className="w-10 h-10 rounded-full flex items-center justify-center border border-neutral-200/50 dark:border-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all duration-300 transform hover:rotate-12 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-accent-gold" />}
          </button>

          {/* User Profile Avatar / Sign In */}
          {isLoggedIn && user ? (
            <div 
              onClick={() => handleLinkClick('dashboard')}
              className="flex items-center gap-2 cursor-pointer border border-neutral-200/50 dark:border-neutral-800/50 p-1.5 pr-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all duration-300"
            >
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-7 h-7 rounded-full object-cover border border-forest-green/20" 
              />
              <span className="text-xs font-semibold hidden md:inline truncate max-w-[80px]">{user.name.split(' ')[0]}</span>
            </div>
          ) : (
            <button 
              onClick={() => handleLinkClick('dashboard')}
              className="bg-forest-green hover:bg-forest-hover dark:bg-[#3ed175] dark:hover:bg-[#5ff597] text-white dark:text-[#0a0e0b] px-4.5 py-2 rounded-md font-header font-medium text-xs tracking-wider transition-all duration-300 transform active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <User className="w-4.5 h-4.5" />
              <span>SIGN IN</span>
            </button>
          )}

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden text-neutral-800 dark:text-neutral-200 cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-[70px] left-0 w-full glass-panel border-t border-neutral-200/50 dark:border-neutral-800/50 rounded-b-lg flex flex-col p-6 gap-4 shadow-xl">
          {navLinks.map(link => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.view, link.subTab)}
              className={`text-left text-base py-2 font-medium border-b border-neutral-200/20 dark:border-neutral-800/20 cursor-pointer ${
                currentView === link.view 
                  ? 'text-forest-green dark:text-[#3ed175]' 
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {link.name}
            </button>
          ))}
          {!isLoggedIn && (
            <button 
              onClick={() => handleLinkClick('dashboard')}
              className="w-full bg-forest-green text-white dark:bg-[#3ed175] dark:text-[#0a0e0b] py-3 rounded-md font-header font-medium text-sm tracking-wider mt-2 cursor-pointer text-center"
            >
              SIGN IN
            </button>
          )}
        </div>
      )}
    </header>
  );
};

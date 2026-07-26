import React, { useState } from 'react';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';

interface LoginProps {
  onLoginSuccess: (user: { name: string; email: string; avatar: string }) => void;
  onCancel: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isEmailView, setIsEmailView] = useState(false);

  const handleSSOLogin = (provider: 'google' | 'apple') => {
    // Simulate successful login
    onLoginSuccess({
      name: provider === 'google' ? "Google Explorer" : "Apple Explorer",
      email: `${provider}.user@kodag.co`,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"
    });
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("Please fill in both email and password.");
      return;
    }
    // Simulate email login
    onLoginSuccess({
      name: email.split('@')[0],
      email: email,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
    });
  };

  return (
    <div className="fixed inset-0 z-[5000] flex items-center justify-center p-6 bg-black">
      {/* Background Image / Video overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1920&q=80" 
          alt="Misty hills backdrop" 
          className="w-full h-full object-cover filter blur-[2px] opacity-75"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/80"></div>
      </div>

      {/* Login panel */}
      <div className="relative w-full max-w-md glass-panel p-8 sm:p-12 rounded-lg shadow-2xl animate-fadeInUp">
        <div className="text-center mb-8">
          <span className="text-[10px] font-bold tracking-widest text-accent-gold uppercase block mb-1">
            Access The Mist
          </span>
          <h2 className="font-header text-3xl font-bold tracking-tight text-white mb-2">
            KODAG
          </h2>
          <p className="text-xs text-neutral-400">
            Sign in to book stays, plan itineraries, and collaborate with buddies.
          </p>
        </div>

        {!isEmailView ? (
          <div className="flex flex-col gap-4">
            {/* Google SSO */}
            <button 
              onClick={() => handleSSOLogin('google')}
              className="w-full p-3.5 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-md text-xs font-semibold tracking-wider flex items-center justify-center gap-3 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.59 5.59 0 0 1 8.4 12.925a5.59 5.59 0 0 1 5.59-5.59c2.25 0 4.168 1.258 5.148 3.109l3.52-2.03C20.666 4.545 16.793 2.5 12.24 2.5a9.75 9.75 0 0 0-9.75 9.75c0 5.385 4.365 9.75 9.75 9.75 5.07 0 9.17-3.75 9.68-8.625H12.24Z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Apple SSO */}
            <button 
              onClick={() => handleSSOLogin('apple')}
              className="w-full p-3.5 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-md text-xs font-semibold tracking-wider flex items-center justify-center gap-3 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.64.74-1.2 1.88-1.05 3 .11.09 2.34.82 3-.44" />
              </svg>
              <span>Continue with Apple</span>
            </button>

            <div className="flex items-center my-3 text-neutral-600">
              <hr className="flex-grow border-white/10" />
              <span className="text-[10px] uppercase font-bold tracking-widest px-3">or</span>
              <hr className="flex-grow border-white/10" />
            </div>

            {/* Email redirect button */}
            <button 
              onClick={() => setIsEmailView(true)}
              className="w-full p-3.5 bg-white text-black hover:bg-neutral-100 rounded-md text-xs font-semibold tracking-wider flex items-center justify-center gap-3 transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Continue with Email</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full p-3 border border-white/10 focus:border-white/30 bg-white/5 rounded-md outline-none text-xs text-white"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full p-3 border border-white/10 focus:border-white/30 bg-white/5 rounded-md outline-none text-xs text-white"
                placeholder="••••••••"
                required
              />
            </div>

            <Button type="submit" variant="primary" className="w-full mt-2 font-semibold tracking-wider py-3" icon={<ArrowRight className="w-4 h-4" />}>
              Sign In
            </Button>

            <button 
              type="button"
              onClick={() => setIsEmailView(false)}
              className="mt-2 text-center text-xs text-neutral-400 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All sign-in options
            </button>
          </form>
        )}

        <div className="border-t border-white/10 mt-6 pt-5 flex justify-center text-xs">
          <button 
            onClick={onCancel}
            className="text-neutral-500 hover:text-white font-semibold cursor-pointer"
          >
            ← Back to browsing (Guest Mode)
          </button>
        </div>
      </div>
    </div>
  );
};

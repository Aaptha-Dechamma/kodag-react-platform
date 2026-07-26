import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md z-[2000] flex items-center justify-center p-4 transition-all duration-300">
      <div className="bg-[#fbfbf9] dark:bg-[#0a0e0b] border border-neutral-200/50 dark:border-neutral-800/50 rounded-lg max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-fadeInUp p-6 sm:p-8">
        <div className="flex justify-between items-center border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4 mb-6">
          <h3 className="font-header text-xl sm:text-2xl font-semibold">{title}</h3>
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
};

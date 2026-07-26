import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  children?: React.ReactNode;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  icon,
  className = '',
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-header font-medium text-sm transition-all duration-300 transform active:scale-95 cursor-pointer";
  
  const variants = {
    primary: "bg-forest-green hover:bg-forest-hover text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 dark:bg-[#3ed175] dark:hover:bg-[#5ff597] dark:text-[#0a0e0b]",
    secondary: "bg-white/80 hover:bg-white text-[#181d19] border border-black/5 backdrop-blur shadow-sm hover:-translate-y-0.5 dark:bg-[#121814]/80 dark:hover:bg-[#121814] dark:text-[#ecf3ee] dark:border-white/10",
    accent: "bg-accent-gold hover:bg-[#b08b30] text-white shadow-md hover:-translate-y-0.5",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-md hover:-translate-y-0.5"
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="w-5 h-5 flex items-center justify-center">{icon}</span>}
      {children}
    </button>
  );
};

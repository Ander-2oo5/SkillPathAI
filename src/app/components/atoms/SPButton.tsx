import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../../lib/utils';

interface SPButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

// Gestalt: Ley de Similitud - todos los botones primarios comparten exactamente:
// - Mismo tono de azul (#0052B4)
// - Misma altura según tamaño
// - Misma tipografía (font-medium)
// Esto unifica la experiencia en las 13 vistas
export const SPButton: React.FC<SPButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-xl transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#0052B4] text-white hover:bg-[#003d87] focus:ring-[#0052B4]',    // Acciones primarias
    secondary: 'border-2 border-[#0052B4] text-[#0052B4] bg-white hover:bg-[#F8F9FA] focus:ring-[#0052B4]',  // Acciones secundarias
    success: 'bg-[#00C853] text-white hover:bg-[#00a344] focus:ring-[#00C853]',    // Confirmaciones
    ghost: 'text-[#1A1A1A] bg-transparent hover:bg-[#F8F9FA] focus:ring-[#404040]' // Acciones terciarias
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};

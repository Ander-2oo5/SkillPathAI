import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../../lib/utils';

interface SPBadgeProps {
  variant: 'completed' | 'in-progress' | 'blocked' | 'critical' | 'medium' | 'low';
  children: React.ReactNode;
  className?: string;
}

// Gestalt: Ley de Similitud - badges con mismo estado comparten color
// Usuario descifra estado en milisegundos gracias a similitud cromática
export const SPBadge: React.FC<SPBadgeProps> = ({ variant, children, className }) => {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide';

  // Código de color estrictamente estandarizado
  const variants = {
    'completed': 'bg-[#00C853] text-white',        // Verde: completado
    'in-progress': 'bg-[#0052B4] text-white',      // Azul: en progreso
    'blocked': 'bg-[#404040] text-white',          // Gris: bloqueado
    'critical': 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]',  // Rojo: crítica
    'medium': 'bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]',    // Amarillo: media
    'low': 'bg-[#E0E7FF] text-[#3730A3] border border-[#C7D2FE]'        // Azul claro: baja
  };

  return (
    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} className={cn(baseStyles, variants[variant], className)}>
      {children}
    </motion.span>
  );
};

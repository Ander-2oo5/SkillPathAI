import React from 'react';
import { motion } from 'motion/react';
import { Check, Lock } from 'lucide-react';
import { SPBadge } from '../atoms/SPBadge';
import { cn } from '../../../lib/utils';

interface LearningModuleItemProps {
  title: string;
  status: 'completed' | 'in-progress' | 'blocked';
  description?: string;
  onClick?: () => void;
}

export const LearningModuleItem: React.FC<LearningModuleItemProps> = ({
  title,
  status,
  description,
  onClick
}) => {
  const isBlocked = status === 'blocked';

  return (
    <motion.div
      whileHover={!isBlocked ? { y: -2, boxShadow: '0 8px 20px rgba(0,0,0,0.1)' } : {}}
      whileTap={!isBlocked ? { scale: 0.99 } : {}}
      onClick={!isBlocked ? onClick : undefined}
      className={cn(
        'bg-white rounded-xl p-5 border border-[rgba(0,0,0,0.1)] transition-all duration-200',
        !isBlocked && 'cursor-pointer hover:shadow-md hover:border-[#0052B4]',
        isBlocked && 'opacity-60 cursor-not-allowed'
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center',
          status === 'completed' && 'bg-[#00C853]',
          status === 'in-progress' && 'bg-[#0052B4]',
          status === 'blocked' && 'bg-[#404040]'
        )}>
          {status === 'completed' && <Check className="w-5 h-5 text-white" />}
          {status === 'in-progress' && <div className="w-3 h-3 bg-white rounded-full" />}
          {status === 'blocked' && <Lock className="w-5 h-5 text-white" />}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <h4 className="font-semibold text-base text-[#1A1A1A]">{title}</h4>
            <SPBadge variant={status}>
              {status === 'completed' ? 'COMPLETADO' : status === 'in-progress' ? 'EN PROGRESO' : 'BLOQUEADO'}
            </SPBadge>
          </div>
          {description && (
            <p className="text-[#404040] text-sm mt-1">{description}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

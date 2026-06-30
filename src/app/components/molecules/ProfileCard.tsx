import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface ProfileCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  selected?: boolean;
  onClick?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  icon,
  title,
  description,
  selected = false,
  onClick
}) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.1)' }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative bg-white rounded-xl p-6 border-2 transition-all duration-200 text-left w-full hover:shadow-md',
        selected ? 'border-[#0052B4] bg-[#F0F7FF]' : 'border-[rgba(0,0,0,0.1)] hover:border-[#0052B4]'
      )}
    >
      {selected && (
        <div className="absolute top-4 right-4">
          <div className="bg-[#0052B4] rounded-full p-1">
            <Check className="w-4 h-4 text-white" />
          </div>
        </div>
      )}
      <div className="text-[#0052B4] text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-lg text-[#1A1A1A] mb-2">{title}</h3>
      <p className="text-[#404040] text-sm">{description}</p>
    </motion.button>
  );
};

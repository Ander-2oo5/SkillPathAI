import React from 'react';
import { motion } from 'motion/react';

interface LoadingAnimationProps {
  text?: string;
}

export const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ text = 'Cargando...' }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center gap-4"
  >
    <div className="relative w-16 h-16">
      <motion.div
        className="absolute inset-0 border-4 border-[#0052B4] border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-2 border-4 border-[#00C853] border-b-transparent rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </div>
    <motion.p
      className="text-[#404040] text-sm"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {text}
    </motion.p>
  </motion.div>
);

interface PageLoadingProps {
  text?: string;
}

export const PageLoading: React.FC<PageLoadingProps> = ({ text }) => (
  <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
    <LoadingAnimation text={text} />
  </div>
);

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  width = '100%',
  height = 20,
  borderRadius = '8px',
}) => (
  <motion.div
    className={className}
    style={{ width, height, borderRadius }}
    animate={{
      background: [
        'linear-gradient(90deg, #F8F9FA 25%, #E8ECF0 50%, #F8F9FA 75%)',
        'linear-gradient(90deg, #F8F9FA 25%, #E8ECF0 50%, #F8F9FA 75%)',
      ],
      backgroundPosition: ['200% 0', '-200% 0'],
    }}
    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    initial={{ opacity: 0.7 }}
  />
);

interface CardSkeletonProps {
  lines?: number;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = ({ lines = 3 }) => (
  <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] space-y-4">
    <Skeleton width="60%" height={24} />
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} width={`${80 - i * 10}%`} height={14} />
    ))}
  </div>
);

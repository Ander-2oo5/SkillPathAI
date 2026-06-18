import React from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import logoImg from '../../../imports/image-6.png';

interface SkillPathLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'icon';
}

export const SkillPathLogo: React.FC<SkillPathLogoProps> = ({ size = 'md', variant = 'full' }) => {
  const sizes = {
    sm: { height: 'h-12', text: 'text-xl', logoHeight: 'h-12' },
    md: { height: 'h-16', text: 'text-2xl', logoHeight: 'h-16' },
    lg: { height: 'h-24', text: 'text-4xl', logoHeight: 'h-24' }
  };

  const currentSize = sizes[size];

  return (
    <div className={`inline-flex items-center gap-0 ${currentSize.height} -ml-16`}>
      <ImageWithFallback
        src={logoImg}
        alt="SkillPath AI"
        className={`${currentSize.logoHeight} w-auto object-contain`}
      />
      {variant === 'full' && (
        <div className={`flex items-center gap-0 ${currentSize.text} font-poppins leading-none -ml-10`}>
          <span className="font-semibold text-[#0052B4]">SkillPath</span>
          <span className="font-extrabold text-[#0B192C]">AI</span>
        </div>
      )}
    </div>
  );
};

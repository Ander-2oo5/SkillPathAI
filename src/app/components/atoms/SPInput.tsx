import React from 'react';
import { cn } from '../../../lib/utils';

interface SPInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  label?: string;
  error?: string;
}

export const SPInput = React.forwardRef<HTMLInputElement, SPInputProps>(
  ({ icon, label, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#404040]">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full rounded-xl border border-[rgba(0,0,0,0.1)] bg-white px-4 py-3 text-base text-[#1A1A1A] placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#0052B4] focus:border-transparent transition-all',
              icon && 'pl-12',
              error && 'border-[#DC2626] focus:ring-[#DC2626]',
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-sm text-[#DC2626]">{error}</p>
        )}
      </div>
    );
  }
);

SPInput.displayName = 'SPInput';

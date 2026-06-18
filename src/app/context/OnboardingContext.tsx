import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Career } from '../data/careers';

interface OnboardingData {
  userType: 'student' | 'professional' | '';
  selectedCareer: Career | null;
  experienceLevel: string;
  specialization: string;
  availability: string;
  cvFile: File | null;
  assessmentScore: number | null;
}

interface OnboardingContextType {
  onboardingData: OnboardingData;
  updateOnboardingData: (data: Partial<OnboardingData>) => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const OnboardingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    userType: '',
    selectedCareer: null,
    experienceLevel: '',
    specialization: '',
    availability: '',
    cvFile: null,
    assessmentScore: null
  });

  const updateOnboardingData = (data: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...data }));
  };

  return (
    <OnboardingContext.Provider value={{ onboardingData, updateOnboardingData }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return context;
};

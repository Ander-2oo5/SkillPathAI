import React, { createContext, useContext, useState, useRef, ReactNode, useCallback } from 'react';
import { api } from '../../lib/api';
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
  submitProfile: (data?: Partial<OnboardingData>) => Promise<void>;
  uploadCv: () => Promise<string | null>;
  isSubmitting: boolean;
  submitError: string | null;
  cvUrl: string | null;
  profileComplete: boolean;
  checkProfile: () => Promise<boolean>;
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
    assessmentScore: null,
  });
  const dataRef = useRef(onboardingData);
  dataRef.current = onboardingData;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [cvUrl, setCvUrl] = useState<string | null>(null);
  const [profileComplete, setProfileComplete] = useState(false);

  const updateOnboardingData = (data: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...data }));
  };

  const uploadCv = useCallback(async (): Promise<string | null> => {
    const current = dataRef.current;
    if (!current.cvFile) return null;
    const res = await api.onboarding.uploadCv(current.cvFile);
    setCvUrl(res.cvUrl);
    return res.cvUrl;
  }, []);

  const submitProfile = useCallback(async (data?: Partial<OnboardingData>) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (data) {
        setOnboardingData(prev => ({ ...prev, ...data }));
      }
      const current = data ?? dataRef.current;
      let finalCvUrl = cvUrl;
      if (current.cvFile && !cvUrl) {
        finalCvUrl = await uploadCv();
      }
      const careerId = current.selectedCareer?.id || '';
      await api.onboarding.submit({
        userType: current.userType,
        careerId,
        experienceLevel: current.experienceLevel,
        specialization: current.specialization || undefined,
        availability: current.availability,
        assessmentScore: current.assessmentScore,
      });
      localStorage.setItem('careerId', careerId);
      localStorage.setItem('careerCategory', current.selectedCareer?.category || '');
      localStorage.setItem('careerName', current.selectedCareer?.name || '');
      setProfileComplete(true);
    } catch (err: any) {
      setSubmitError(err.message || 'Error al enviar perfil');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, [cvUrl, uploadCv]);

  const checkProfile = useCallback(async (): Promise<boolean> => {
    try {
      const profile = await api.onboarding.getProfile();
      const complete = !!(profile.userType && profile.careerId);
      setProfileComplete(complete);
      if (complete) {
        const selectedCareer = profile.career
          ? { id: profile.career.id, name: profile.career.name, category: profile.career.categoryId, type: profile.career.type as 'university' | 'technical' }
          : null;
        if (selectedCareer) {
          localStorage.setItem('careerId', selectedCareer.id);
          localStorage.setItem('careerCategory', selectedCareer.category);
          localStorage.setItem('careerName', selectedCareer.name);
        }
        setOnboardingData(prev => ({
          ...prev,
          userType: (profile.userType as any) || '',
          experienceLevel: profile.experienceLevel || '',
          availability: profile.availability || '',
          specialization: profile.specialization || '',
          assessmentScore: profile.assessmentScore,
          selectedCareer,
        }));
      }
      return complete;
    } catch {
      setProfileComplete(false);
      return false;
    }
  }, []);

  return (
    <OnboardingContext.Provider value={{
      onboardingData,
      updateOnboardingData,
      submitProfile,
      uploadCv,
      isSubmitting,
      submitError,
      cvUrl,
      profileComplete,
      checkProfile,
    }}>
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

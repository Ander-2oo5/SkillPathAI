import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { useOnboarding } from '../../context/OnboardingContext';

export const ProtectedRoute: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const { checkProfile } = useOnboarding();
  const [onboardingChecked, setOnboardingChecked] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    if (isAuthenticated && !onboardingChecked) {
      checkProfile().then((complete) => {
        setHasProfile(complete);
        setOnboardingChecked(true);
      });
    }
  }, [isAuthenticated, onboardingChecked, checkProfile]);

  if (isLoading) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#0052B4] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#404040]">Verificando sesión...</p>
        </div>
      </motion.div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (onboardingChecked && !hasProfile) {
    return <Navigate to="/onboarding" replace />;
  }

  return <Outlet />;
};

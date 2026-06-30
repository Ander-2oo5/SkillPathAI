import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { OnboardingProvider } from './context/OnboardingContext';
import { ProtectedRoute } from './components/guards/ProtectedRoute';
import { PublicRoute } from './components/guards/PublicRoute';
import { DigitalCoach } from './components/organisms/DigitalCoach';

import { LandingPage } from './views/LandingPage';
import { LoginPage } from './views/LoginPage';
import { SignupPage } from './views/SignupPage';
import { OnboardingPage } from './views/OnboardingPage';
import { OnboardingAssessmentPage } from './views/OnboardingAssessmentPage';
import { OnboardingResultPage } from './views/OnboardingResultPage';
import { DashboardPage } from './views/DashboardPage';
import { LearningPathPage } from './views/LearningPathPage';
import { SimulatorPage } from './views/SimulatorPage';
import { AnalysisPage } from './views/AnalysisPage';
import { LessonPlayerPage } from './views/LessonPlayerPage';
import { AssessmentPage } from './views/AssessmentPage';
import { ReviewPage } from './views/ReviewPage';
import { SettingsPage } from './views/SettingsPage';
import { ModuleDetailPage } from './views/ModuleDetailPage';
import { ModuleAssessmentPage } from './views/ModuleAssessmentPage';

export default function App() {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <BrowserRouter>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/onboarding-assessment" element={<OnboardingAssessmentPage />} />
          <Route path="/onboarding-result" element={<OnboardingResultPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/learning-path" element={<LearningPathPage />} />
            <Route path="/simulator" element={<SimulatorPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/lesson" element={<LessonPlayerPage />} />
            <Route path="/module/:categoryId/:moduleId" element={<ModuleDetailPage />} />
            <Route path="/module-assessment/:categoryId/:moduleId" element={<ModuleAssessmentPage />} />
            <Route path="/assessment" element={<AssessmentPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <DigitalCoach />
      </BrowserRouter>
      </OnboardingProvider>
    </AuthProvider>
  );
}

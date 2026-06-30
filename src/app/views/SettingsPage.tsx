import React, { useState } from 'react';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPInput } from '../components/atoms/SPInput';
import { SPButton } from '../components/atoms/SPButton';
import { GeneratePlanModal } from '../components/organisms/GeneratePlanModal';
import { useOnboarding } from '../context/OnboardingContext';
import { User, Mail, Lock, Bell, Shield, CreditCard, GraduationCap, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem, SlideIn } from '../components/animations';

export const SettingsPage: React.FC = () => {
  const { onboardingData } = useOnboarding();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'preferences' | 'subscription'>('profile');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showGeneratePlan, setShowGeneratePlan] = useState(false);

  const tabs = [
    { id: 'profile' as const, label: 'Perfil', icon: <User className="w-5 h-5" /> },
    { id: 'security' as const, label: 'Seguridad', icon: <Shield className="w-5 h-5" /> },
    { id: 'preferences' as const, label: 'Preferencias', icon: <Bell className="w-5 h-5" /> },
    { id: 'subscription' as const, label: 'Suscripción', icon: <CreditCard className="w-5 h-5" /> }
  ];

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <AnimatedPage>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Configuración</h1>
            <p className="text-[#404040]">Administra tu cuenta y preferencias</p>
          </div>

          {/* Tabs */}
          <motion.div layout className="flex gap-2 mb-6 border-b border-[rgba(0,0,0,0.1)] overflow-x-auto">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#0052B4] text-[#0052B4]'
                    : 'border-transparent text-[#404040] hover:text-[#1A1A1A]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.icon}
                <span className="font-semibold">{tab.label}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Tab Content */}
          <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)]">
            {activeTab === 'profile' && (
              <div>
                <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">Información Personal</h2>
                <div className="space-y-4 max-w-2xl">
                  <SPInput
                    label="Nombre completo"
                    defaultValue="Juan Pérez"
                    icon={<User className="w-5 h-5" />}
                  />
                  <SPInput
                    type="email"
                    label="Correo electrónico"
                    defaultValue="juan@ejemplo.com"
                    icon={<Mail className="w-5 h-5" />}
                  />

                  {/* Career Info Display */}
                  {onboardingData.selectedCareer && (
                    <div className="bg-[#F0F7FF] border border-[#0052B4]/20 rounded-xl p-5 mt-6">
                      <h3 className="font-semibold text-[#1A1A1A] mb-4">Tu Perfil Académico</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          {onboardingData.userType === 'student' ?
                            <GraduationCap className="w-5 h-5 text-[#0052B4]" /> :
                            <Briefcase className="w-5 h-5 text-[#0052B4]" />
                          }
                          <div>
                            <p className="text-xs text-[#404040]">Tipo de perfil</p>
                            <p className="font-semibold text-[#1A1A1A]">
                              {onboardingData.userType === 'student' ? 'Estudiante' : 'Profesional'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <GraduationCap className="w-5 h-5 text-[#0052B4]" />
                          <div>
                            <p className="text-xs text-[#404040]">Carrera</p>
                            <p className="font-semibold text-[#1A1A1A]">
                              {onboardingData.selectedCareer.name}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5 text-[#0052B4]" />
                          <div>
                            <p className="text-xs text-[#404040]">Nivel</p>
                            <p className="font-semibold text-[#1A1A1A]">
                              {onboardingData.experienceLevel === 'beginner' ? 'Principiante' :
                               onboardingData.experienceLevel === 'intermediate' ? 'Intermedio' : 'Avanzado'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-4">
                    <SPButton variant="primary">Guardar Cambios</SPButton>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">Seguridad de la Cuenta</h2>

                {/* Change Password */}
                <div className="max-w-2xl mb-8">
                  <h3 className="font-semibold text-[#1A1A1A] mb-4">Cambiar Contraseña</h3>
                  <div className="space-y-4">
                    <SPInput
                      type="password"
                      label="Contraseña actual"
                      icon={<Lock className="w-5 h-5" />}
                    />
                    <SPInput
                      type="password"
                      label="Nueva contraseña"
                      icon={<Lock className="w-5 h-5" />}
                    />
                    <SPInput
                      type="password"
                      label="Confirmar nueva contraseña"
                      icon={<Lock className="w-5 h-5" />}
                    />
                    <SPButton variant="primary">Actualizar Contraseña</SPButton>
                  </div>
                </div>

                {/* Two Factor Auth */}
                <div className="border-t border-[rgba(0,0,0,0.1)] pt-8">
                  <h3 className="font-semibold text-[#1A1A1A] mb-2">
                    Autenticación de Dos Factores (2FA)
                  </h3>
                  <p className="text-[#404040] text-sm mb-4">
                    Agrega una capa extra de seguridad a tu cuenta
                  </p>
                  <label className="flex items-center gap-3 cursor-pointer w-fit">
                    <div className="relative">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={twoFactorEnabled}
                        onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                      />
                      <div
                        className={`w-14 h-7 rounded-full transition-colors ${
                          twoFactorEnabled ? 'bg-[#00C853]' : 'bg-[#cbced4]'
                        }`}
                      >
                        <div
                          className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform absolute top-0.5 ${
                            twoFactorEnabled ? 'translate-x-7' : 'translate-x-0.5'
                          }`}
                        />
                      </div>
                    </div>
                    <span className="font-medium text-[#1A1A1A]">
                      {twoFactorEnabled ? 'Activado' : 'Desactivado'}
                    </span>
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div>
                <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">Preferencias</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A] mb-3">Notificaciones</h3>
                    <div className="space-y-3">
                      {[
                        'Notificaciones de progreso',
                        'Recordatorios de estudio',
                        'Nuevas recomendaciones de IA',
                        'Newsletter semanal'
                      ].map((item) => (
                        <label key={item} className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" className="w-5 h-5 rounded border-[rgba(0,0,0,0.1)]" defaultChecked />
                          <span className="text-[#1A1A1A]">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[rgba(0,0,0,0.1)] pt-6">
                    <h3 className="font-semibold text-[#1A1A1A] mb-3">Accesibilidad</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-5 h-5 rounded border-[rgba(0,0,0,0.1)]" />
                        <span className="text-[#1A1A1A]">Modo alto contraste</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-5 h-5 rounded border-[rgba(0,0,0,0.1)]" />
                        <span className="text-[#1A1A1A]">Reducir animaciones</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'subscription' && (
              <div>
                <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">
                  Gestión de Suscripción
                </h2>

                {/* Current Plan */}
                <div className="bg-gradient-to-br from-[#0052B4] to-[#0B192C] rounded-xl p-6 text-white mb-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-2xl mb-2">Plan Premium</h3>
                      <p className="text-white/80">Acceso completo a todas las funcionalidades</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold">$29</p>
                      <p className="text-white/80 text-sm">/mes</p>
                    </div>
                  </div>
                </div>

                {/* Projects Generator */}
                <div className="border-t border-[rgba(0,0,0,0.1)] pt-6">
                  <h3 className="font-semibold text-[#1A1A1A] mb-3">
                    Generador de Proyectos para {onboardingData.selectedCareer?.name || 'tu Portafolio'}
                  </h3>
                  <p className="text-[#404040] text-sm mb-4">
                    {onboardingData.selectedCareer
                      ? `La IA genera proyectos prácticos específicos de ${onboardingData.selectedCareer.name} basados en tu nivel y objetivos`
                      : 'La IA genera proyectos prácticos personalizados basados en tu perfil y objetivos'}
                  </p>
                  <SPButton variant="primary" onClick={() => setShowGeneratePlan(true)}>
                    Generar Proyecto de {onboardingData.selectedCareer?.name || 'tu área'}
                  </SPButton>
                </div>
              </div>
            )}
          </div>
        </div>
        </AnimatedPage>

        {/* Generate Plan Modal */}
        <GeneratePlanModal
          isOpen={showGeneratePlan}
          onClose={() => setShowGeneratePlan(false)}
          context="general"
        />
      </main>
    </div>
  );
};

import React from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, Brain, Target, TrendingUp, Users } from 'lucide-react';
import { SkillPathLogo } from '../components/organisms/SkillPathLogo';
import { SPButton } from '../components/atoms/SPButton';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem } from '../components/animations';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <AnimatedPage>
    <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white">
      {/* Header */}
      <FadeIn delay={0}>
      <header className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <SkillPathLogo size="lg" variant="full" />
          <div className="flex gap-4">
            <SPButton variant="ghost" onClick={() => navigate('/login')}>
              Iniciar Sesión
            </SPButton>
            <SPButton variant="primary" onClick={() => navigate('/signup')}>
              Comenzar Gratis
            </SPButton>
          </div>
        </div>
      </header>
      </FadeIn>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.2}} className="text-5xl font-bold text-[#1A1A1A] mb-6">
            Tu camino profesional potenciado por{' '}
            <span className="text-[#0052B4]">Inteligencia Artificial</span>
          </motion.h1>
          <motion.p initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.3}} className="text-xl text-[#404040] mb-8 max-w-2xl mx-auto">
            Descubre qué habilidades necesitas desarrollar para alcanzar tus metas laborales.
            SkillPath AI analiza tu perfil y crea rutas de aprendizaje personalizadas basadas en
            las demandas reales del mercado.
          </motion.p>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.4}} className="flex gap-4 justify-center">
            <SPButton variant="primary" size="lg" onClick={() => navigate('/signup')}>
              Comenzar Ahora <ArrowRight className="ml-2 w-5 h-5" />
            </SPButton>
            <SPButton variant="secondary" size="lg">
              Ver Demo
            </SPButton>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <StaggerContainer>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          <StaggerItem className="h-full"><FeatureCard
            icon={<Brain className="w-8 h-8" />}
            title="Inteligencia Artificial"
            description="Rutas de aprendizaje personalizadas basadas en tu perfil y objetivos profesionales."
          /></StaggerItem>
          <StaggerItem className="h-full"><FeatureCard
            icon={<Target className="w-8 h-8" />}
            title="Análisis de Brechas"
            description="Identifica exactamente qué habilidades te faltan para tu rol ideal."
          /></StaggerItem>
          <StaggerItem className="h-full"><FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Simulador de Carrera"
            description="Visualiza diferentes trayectorias profesionales y sus requerimientos."
          /></StaggerItem>
          <StaggerItem className="h-full"><FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Basado en Datos Reales"
            description="Información actualizada del mercado laboral y demandas de la industria."
          /></StaggerItem>
        </div>
        </StaggerContainer>
      </section>

      {/* CTA Section */}
      <FadeIn delay={0.5}>
      <section className="container mx-auto px-6 py-20">
        <div className="bg-[#0052B4] rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Listo para impulsar tu carrera?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Únete a miles de profesionales que están transformando su futuro con SkillPath AI.
          </p>
          <SPButton variant="success" size="lg" onClick={() => navigate('/onboarding')}>
            Iniciar Diagnóstico Gratis
            </SPButton>
          </div>
      </section>
      </FadeIn>
    </div>
    </AnimatedPage>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <motion.div
    className="h-full flex flex-col bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] hover:shadow-lg transition-shadow"
    whileHover={{ y: -4 }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    <div className="text-[#0052B4] mb-4">{icon}</div>
    <h3 className="font-bold text-lg text-[#1A1A1A] mb-2">{title}</h3>
    <p className="text-[#404040] text-sm flex-1">{description}</p>
  </motion.div>
);

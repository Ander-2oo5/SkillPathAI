import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { motion } from 'motion/react';
import { AnimatedPage, StaggerContainer, StaggerItem } from '../components/animations';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPButton } from '../components/atoms/SPButton';
import { api } from '../../lib/api';
import { Loader2, BookOpen, ChevronLeft, ChevronRight, CheckCircle, Lock, Play } from 'lucide-react';

interface Section {
  title: string;
  content: string;
}

interface ModuleContent {
  id: string;
  title: string;
  status: string;
  description: string;
  sections: Section[];
}

export const ModuleDetailPage: React.FC = () => {
  const { categoryId, moduleId } = useParams<{ categoryId: string; moduleId: string }>();
  const navigate = useNavigate();
  const [moduleContent, setModuleContent] = useState<ModuleContent | null>(null);
  const [loading, setLoading] = useState(true);

  const careerCategory = categoryId || localStorage.getItem('careerCategory') || 'tech';
  const modId = moduleId || '1';

  useEffect(() => {
    if (!careerCategory || !modId) return;
    api.careers.getModuleContent(careerCategory, modId)
      .then(setModuleContent)
      .catch(() => navigate('/learning-path'))
      .finally(() => setLoading(false));
  }, [careerCategory, modId, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#F8F9FA]">
        <AppSidebar />
        <main className="flex-1 ml-72 p-8 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0052B4]" />
        </main>
      </div>
    );
  }

  if (!moduleContent) return null;

  const sectionCount = moduleContent.sections.length;
  const isBlocked = moduleContent.status === 'blocked';
  const isInProgress = moduleContent.status === 'in-progress';
  const isCompleted = moduleContent.status === 'completed';

  return (
    <AnimatedPage>
      <div className="flex min-h-screen bg-[#F8F9FA]">
        <AppSidebar />

        <main className="flex-1 ml-72 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm text-[#404040] mb-2">
              <span>{localStorage.getItem('careerName') || 'Tu carrera'}</span>
              <span>›</span>
              <span>Módulo {modId}</span>
            </div>
            <h1 className="text-3xl font-bold text-[#1A1A1A]">
              {moduleContent.title}
            </h1>
            <p className="text-[#404040] mt-2">
              {moduleContent.description}
            </p>
            <div className="flex items-center gap-3 mt-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                isInProgress ? 'bg-[#E0F2FE] text-[#0052B4]' :
                isCompleted ? 'bg-[#E8F5E9] text-[#00C853]' :
                'bg-[#F5F5F5] text-[#808080]'
              }`}>
                {isInProgress ? 'En progreso' : isCompleted ? 'Completado' : 'Bloqueado'}
              </span>
              <span className="text-sm text-[#808080]">
                {sectionCount} secciones
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-black rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm transition-all">
                  <Play className="w-8 h-8 text-white ml-1" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <SPButton variant="secondary" size="sm" onClick={() => navigate('/learning-path')}>
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Volver
                </SPButton>
                <div className="text-sm text-[#404040]">
                  Módulo {modId} de 8
                </div>
                {!isBlocked && (
                  <SPButton variant="primary" size="sm" onClick={() => navigate(`/module-assessment/${careerCategory}/${modId}`)}>
                    {isCompleted ? 'Ver Evaluación' : 'Evaluación'}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </SPButton>
                )}
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)]">
                <h3 className="font-bold text-lg text-[#1A1A1A] mb-4">
                  Contenido del Módulo
                </h3>
                <StaggerContainer className="space-y-4">
                  {moduleContent.sections.map((section, i) => (
                    <StaggerItem key={i}>
                    <div className="pb-4 border-b border-[rgba(0,0,0,0.1)] last:border-0">
                      <h4 className="font-semibold text-[#1A1A1A] mb-2 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#0052B4] text-white text-xs flex items-center justify-center font-bold shrink-0">
                          {i + 1}
                        </span>
                        {section.title}
                      </h4>
                      <p className="text-sm text-[#404040] ml-8">
                        {section.content}
                      </p>
                    </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)] h-fit">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-[#0052B4]" />
                <h2 className="font-bold text-lg text-[#1A1A1A]">
                  Resumen
                </h2>
              </div>

              <div className="space-y-3 text-sm text-[#404040] mb-6">
                <div className="flex justify-between pb-2 border-b border-[rgba(0,0,0,0.1)]">
                  <span>Estado</span>
                  <span className={`font-medium ${
                    isInProgress ? 'text-[#0052B4]' :
                    isCompleted ? 'text-[#00C853]' : 'text-[#808080]'
                  }`}>
                    {isInProgress ? 'En progreso' : isCompleted ? 'Completado' : 'Bloqueado'}
                  </span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[rgba(0,0,0,0.1)]">
                  <span>Secciones</span>
                  <span className="font-medium text-[#1A1A1A]">{sectionCount}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[rgba(0,0,0,0.1)]">
                  <span>Preguntas</span>
                  <span className="font-medium text-[#1A1A1A]">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Aprobación</span>
                  <span className="font-medium text-[#0052B4]">80%</span>
                </div>
              </div>

              {isInProgress && (
                <SPButton
                  variant="success"
                  className="w-full"
                  onClick={() => navigate(`/module-assessment/${careerCategory}/${modId}`)}
                >
                  <CheckCircle className="w-5 h-5 mr-1" />
                  Marcar como Completado
                </SPButton>
              )}
              {isBlocked && (
                <div className="w-full bg-[#F5F5F5] text-[#808080] px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 cursor-not-allowed text-sm">
                  <Lock className="w-4 h-4" />
                  Módulo Bloqueado
                </div>
              )}
              {isCompleted && (
                <SPButton
                  variant="secondary"
                  className="w-full"
                  onClick={() => navigate(`/module-assessment/${careerCategory}/${modId}`)}
                >
                  <CheckCircle className="w-5 h-5 mr-1" />
                  Ver Evaluación
                </SPButton>
              )}
            </div>
          </div>
        </div>
        </main>
      </div>
    </AnimatedPage>
  );
};

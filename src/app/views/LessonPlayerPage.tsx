import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPButton } from '../components/atoms/SPButton';
import { useOnboarding } from '../context/OnboardingContext';
import { getLessonContentByCareer } from '../data/careerContent';
import { Play, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

export const LessonPlayerPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();
  const [completed, setCompleted] = useState(false);

  // Obtener contenido de lección según la carrera
  const lessonContent = getLessonContentByCareer(onboardingData.selectedCareer?.category || 'default');
  const notes = lessonContent.notes;
  const codeExample = lessonContent.practicalExample;
  const exampleTitle = lessonContent.exampleTitle;

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm text-[#404040] mb-2">
              <span>{onboardingData.selectedCareer?.name || 'Tu carrera'}</span>
              <span>›</span>
              <span>Módulo 3</span>
              <span>›</span>
              <span>Lección 2</span>
            </div>
            <h1 className="text-3xl font-bold text-[#1A1A1A]">
              Contenido del Curso
            </h1>
            <p className="text-[#404040] text-sm mt-2">
              Lección específica para {onboardingData.selectedCareer?.name || 'tu área de estudio'}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Video Player */}
            <div className="lg:col-span-2 space-y-6">
              {/* Video Container */}
              <div className="bg-black rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm transition-all">
                  <Play className="w-8 h-8 text-white ml-1" />
                </button>
              </div>

              {/* Video Controls */}
              <div className="flex items-center justify-between">
                <SPButton variant="secondary" size="sm" onClick={() => navigate('/learning-path')}>
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Anterior
                </SPButton>
                <div className="text-sm text-[#404040]">
                  Lección 2 de 8
                </div>
                <SPButton variant="primary" size="sm" onClick={() => navigate('/learning-path')}>
                  Siguiente
                  <ChevronRight className="w-4 h-4 ml-1" />
                </SPButton>
              </div>

              {/* Code/Example Block */}
              <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)]">
                <h3 className="font-bold text-lg text-[#1A1A1A] mb-4">
                  {exampleTitle}
                </h3>
                <div className="bg-[#0B192C] rounded-xl p-6 overflow-x-auto">
                  <pre className="text-sm">
                    <code className="text-white font-mono leading-relaxed">
                      {codeExample}
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Notes Panel */}
            <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)] h-fit">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-[#0052B4]" />
                <h2 className="font-bold text-lg text-[#1A1A1A]">
                  Apuntes Estructurados
                </h2>
              </div>

              <div className="space-y-4">
                {notes.map((note, index) => (
                  <div key={index} className="pb-4 border-b border-[rgba(0,0,0,0.1)] last:border-0">
                    <h4 className="font-semibold text-[#1A1A1A] mb-2">
                      {note.title}
                    </h4>
                    <p className="text-sm text-[#404040]">
                      {note.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[rgba(0,0,0,0.1)]">
                <SPButton
                  variant={completed ? "secondary" : "success"}
                  className="w-full"
                  onClick={() => {
                    setCompleted(true);
                    setTimeout(() => navigate('/learning-path'), 1000);
                  }}
                  disabled={completed}
                >
                  {completed ? '✓ Completado' : 'Marcar como Completado'}
                </SPButton>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

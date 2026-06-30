import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { CircularProgress } from '../components/organisms/CircularProgress';
import { SPButton } from '../components/atoms/SPButton';
import { RecommendationModal } from '../components/organisms/RecommendationModal';
import { useOnboarding } from '../context/OnboardingContext';
import { api } from '../../lib/api';
import { CheckCircle, Lightbulb, Target, TrendingUp, Plus, X, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem, SlideIn } from '../components/animations';

interface DailyTask {
  id: number;
  title: string;
  completed: boolean;
  category: string;
}

interface Module {
  id: string;
  title: string;
  status: string;
  description: string;
}

const getMentorAdvice = (careerId?: string): string => {
  const advice: Record<string, string> = {
    'primary-education': 'Basándome en tu progreso en Educación Primaria, te recomiendo enfocarte en completar el módulo de "Didáctica General" antes de avanzar a Planificación Curricular. Esto fortalecerá tu comprensión de cómo enseñar efectivamente.',
    'nursing': 'Como estudiante de Enfermería, es crucial que domines los protocolos de asepsia antes de avanzar a farmacología. La seguridad del paciente es primordial.',
    'software-eng': 'Basándome en tu progreso, te recomiendo enfocarte en completar el módulo de "Estado y Props en React" antes de avanzar a Redux. Esto fortalecerá tu base.',
    'business-admin': 'Para Administración de Empresas, dominar el análisis financiero básico es fundamental antes de avanzar a estrategias empresariales complejas.',
    'civil-eng': 'Como estudiante de Ingeniería Civil, asegúrate de dominar los cálculos de resistencia de materiales antes de avanzar a diseño estructural.',
    'graphic-design': 'En Diseño Gráfico, es esencial dominar los fundamentos de composición y color antes de avanzar a herramientas digitales complejas.',
    'law': 'Para Derecho, te recomiendo fortalecer tus bases en metodología jurídica antes de avanzar a ramas especializadas.',
    'journalism': 'En Periodismo, practica la redacción de leads y las 5 W diariamente. Esto fortalecerá tu escritura antes de abordar géneros complejos.',
    'obstetrics': 'Como estudiante de Obstetricia, es fundamental dominar las maniobras de Leopold y el cálculo de edad gestacional antes de avanzar a complicaciones obstétricas. La detección temprana de riesgos en el control prenatal es la clave de tu práctica.',
    'default': 'Basándome en tu progreso, te recomiendo enfocarte en completar los módulos fundamentales antes de avanzar a temas especializados. Esto fortalecerá tu base de conocimientos.'
  };

  return advice[careerId || 'default'] || advice.default;
};

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);
  const [loading, setLoading] = useState(true);
  const [modules, setModules] = useState<Module[]>([]);
  const [progressLoading, setProgressLoading] = useState(true);

  const selectedCareer = useMemo(() => {
    if (onboardingData.selectedCareer) return onboardingData.selectedCareer;
    const id = localStorage.getItem('careerId');
    const category = localStorage.getItem('careerCategory');
    const name = localStorage.getItem('careerName');
    if (id && category && name) {
      return { id, name, category, type: 'university' as const };
    }
    return null;
  }, [onboardingData.selectedCareer]);

  const categoryId = selectedCareer?.category || 'default';

  useEffect(() => {
    setLoading(true);
    api.careers.getContent<DailyTask[]>('tasks', categoryId)
      .then(setDailyTasks)
      .catch(() => setDailyTasks([]))
      .finally(() => setLoading(false));
  }, [categoryId]);

  useEffect(() => {
    setProgressLoading(true);
    api.careers.getContent<Module[]>('modules', categoryId)
      .then(setModules)
      .catch(() => setModules([]))
      .finally(() => setProgressLoading(false));
  }, [categoryId]);

  const completedModules = modules.filter(m => m.status === 'completed').length;
  const inProgressModules = modules.filter(m => m.status === 'in-progress').length;
  const progressPercent = modules.length > 0
    ? Math.round(((completedModules + inProgressModules) / modules.length) * 100)
    : 0;

  const toggleTask = (id: number) => {
    setDailyTasks(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask = {
        id: Date.now(),
        title: newTaskTitle,
        completed: false,
        category: categoryId,
      };
      setDailyTasks([...dailyTasks, newTask]);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const deleteTask = (id: number) => {
    setDailyTasks(tasks => tasks.filter(task => task.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <AnimatedPage>
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              ¡Bienvenido de nuevo, {onboardingData.userType === 'student' ? 'Estudiante' : 'Profesional'}! 👋
            </h1>
            <p className="text-[#404040]">
              {selectedCareer
                ? `Continúa tu camino en ${selectedCareer.name}`
                : 'Continúa tu camino hacia el desarrollo profesional'}
            </p>
          </div>

          <StaggerContainer>
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <StaggerItem><StatCard
              icon={<Target className="w-6 h-6" />}
              label="Módulos Completados"
              value={progressLoading ? '...' : `${completedModules}/${modules.length}`}
              color="#00C853"
            /></StaggerItem>
            <StaggerItem><StatCard
              icon={<TrendingUp className="w-6 h-6" />}
              label="Racha de Días"
              value="0 días"
              color="#0052B4"
            /></StaggerItem>
            <StaggerItem><StatCard
              icon={<CheckCircle className="w-6 h-6" />}
              label="Habilidades Adquiridas"
              value="0"
              color="#F59E0B"
            /></StaggerItem>
            <StaggerItem><StatCard
              icon={<Lightbulb className="w-6 h-6" />}
              label="Índice de Empleabilidad"
              value="0%"
              color="#DC2626"
            /></StaggerItem>
          </div>
          </StaggerContainer>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <SlideIn direction="left"><div className="bg-gradient-to-br from-[#0052B4] to-[#0B192C] rounded-2xl p-6 text-white">
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 rounded-full p-3">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">Consejo del Mentor IA para {selectedCareer?.name || 'tu carrera'}</h3>
                    <p className="text-white/90 mb-4">
                      {getMentorAdvice(selectedCareer?.id)}
                    </p>
                    <SPButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setShowRecommendations(true)}
                    >
                      Ver Recomendación Completa
                    </SPButton>
                  </div>
                </div>
              </div></SlideIn>

              <SlideIn direction="up"><div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-xl text-[#1A1A1A]">Tareas de Hoy</h2>
                  <button
                    onClick={() => setShowAddTask(!showAddTask)}
                    className="text-[#0052B4] hover:bg-[#F0F7FF] p-2 rounded-lg transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                {showAddTask && (
                  <div className="mb-4 flex gap-2">
                    <input
                      type="text"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTask()}
                      placeholder="Nueva tarea..."
                      className="flex-1 px-4 py-2 rounded-lg border border-[rgba(0,0,0,0.1)] focus:outline-none focus:ring-2 focus:ring-[#0052B4]"
                      autoFocus
                    />
                    <SPButton variant="success" size="sm" onClick={addTask}>
                      Añadir
                    </SPButton>
                  </div>
                )}

                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-[#0052B4]" />
                  </div>
                ) : (
                  <div className="space-y-2">
                    {dailyTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F9FA] transition-colors group"
                      >
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                            task.completed
                              ? 'bg-[#00C853] border-[#00C853]'
                              : 'border-[#404040] hover:border-[#0052B4]'
                          }`}
                        >
                          {task.completed && <CheckCircle className="w-4 h-4 text-white" />}
                        </button>
                        <span
                          className={`flex-1 cursor-pointer ${
                            task.completed ? 'text-[#404040] line-through' : 'text-[#1A1A1A]'
                          }`}
                          onClick={() => toggleTask(task.id)}
                        >
                          {task.title}
                        </span>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="opacity-0 group-hover:opacity-100 text-[#DC2626] hover:bg-[#FEE2E2] p-1 rounded transition-all"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-[rgba(0,0,0,0.1)]">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#404040]">
                      {dailyTasks.filter(t => t.completed).length} de {dailyTasks.length} completadas
                    </span>
                    <span className="text-[#00C853] font-semibold">
                      {dailyTasks.length > 0
                        ? Math.round((dailyTasks.filter(t => t.completed).length / dailyTasks.length) * 100)
                        : 0}%
                    </span>
                  </div>
                </div>
              </div></SlideIn>
            </div>

            <SlideIn direction="right"><div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)] flex flex-col items-center justify-center">
              <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">Progreso Global</h2>
              {progressLoading ? (
                <Loader2 className="w-8 h-8 animate-spin text-[#0052B4]" />
              ) : (
                <>
                  <CircularProgress percentage={progressPercent} label="Completado" />
                  <p className="text-[#404040] text-sm text-center mt-6">
                    Estás en el {progressPercent}% de tu ruta hacia {selectedCareer?.name || 'tu objetivo'}
                  </p>
                </>
              )}
              <SPButton
                variant="primary"
                className="mt-4 w-full"
                onClick={() => navigate('/learning-path')}
              >
                Continuar Aprendiendo
              </SPButton>
            </div>
            </SlideIn>
          </div>
          </div></AnimatedPage>

        <RecommendationModal
          isOpen={showRecommendations}
          onClose={() => setShowRecommendations(false)}
        />
      </main>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, color }) => (
  <motion.div className="bg-white rounded-xl p-5 border border-[rgba(0,0,0,0.1)]" whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.1)' }}>
    <div className="flex items-center gap-3 mb-2">
      <div style={{ color }}>{icon}</div>
      <span className="text-[#404040] text-sm">{label}</span>
    </div>
    <p className="text-2xl font-bold text-[#1A1A1A]">{value}</p>
  </motion.div>
);

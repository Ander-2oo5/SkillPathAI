import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem } from '../components/animations';
import { ProfileCard } from '../components/molecules/ProfileCard';
import { SPButton } from '../components/atoms/SPButton';
import { SkillPathLogo } from '../components/organisms/SkillPathLogo';
import { useOnboarding } from '../context/OnboardingContext';
import { Code, Briefcase, GraduationCap, Clock, Upload, FileText, Search, User, Target, Loader2 } from 'lucide-react';
import { careerCategories, type Career } from '../data/careers';
import { getSpecializationsByCareer } from '../data/careerSpecializations';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateOnboardingData, submitProfile, isSubmitting, submitError } = useOnboarding();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<'student' | 'professional' | ''>('');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<string>('');
  const [specialization, setSpecialization] = useState<string>('');
  const [availability, setAvailability] = useState<string>('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const totalSteps = 7;
  const progress = (step / totalSteps) * 100;

  const handleContinue = async () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      try {
        await submitProfile({
          userType,
          selectedCareer,
          experienceLevel,
          specialization,
          availability,
          cvFile,
        });
        navigate('/onboarding-assessment');
      } catch {}
    }
  };

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white px-6 py-12">
        <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <SkillPathLogo size="lg" variant="full" />
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-[#1A1A1A]">
              Paso {step} de {totalSteps}
            </span>
            <span className="text-sm text-[#0052B4] font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-[#F8F9FA] rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#0052B4] to-[#00C853] h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <motion.div key={step} initial={{opacity: 0, x: 40}} animate={{opacity: 1, x: 0}} exit={{opacity: 0, x: -40}} transition={{duration: 0.3}} className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)] mb-6">
          {step === 1 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                ¿Eres estudiante o profesional?
              </h1>
              <p className="text-[#404040] mb-8">
                Esto nos ayudará a personalizar tu experiencia de aprendizaje
              </p>

              <StaggerContainer className="grid md:grid-cols-2 gap-6">
                <StaggerItem>
                  <ProfileCard
                    icon={<GraduationCap className="w-12 h-12" />}
                    title="Estudiante"
                    description="Estoy estudiando o planeo estudiar una carrera universitaria o técnica."
                    selected={userType === 'student'}
                    onClick={() => setUserType('student')}
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProfileCard
                    icon={<Briefcase className="w-12 h-12" />}
                    title="Profesional"
                    description="Ya ejerzo una profesión y quiero mejorar o cambiar de área."
                    selected={userType === 'professional'}
                    onClick={() => setUserType('professional')}
                  />
                </StaggerItem>
              </StaggerContainer>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                ¿Qué carrera te interesa?
              </h1>
              <p className="text-[#404040] mb-6">
                Busca y selecciona tu carrera actual o la que te gustaría estudiar
              </p>

              {/* Search with Dropdown */}
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#404040]" />
                  <input
                    type="text"
                    placeholder="Buscar carrera..."
                    value={selectedCareer ? selectedCareer.name : searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setSelectedCareer(null);
                    }}
                    onFocus={() => {
                      if (selectedCareer) {
                        setSearchTerm('');
                        setSelectedCareer(null);
                      }
                    }}
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-[rgba(0,0,0,0.1)] focus:outline-none focus:ring-2 focus:ring-[#0052B4]"
                  />
                </div>

                {/* Dropdown Results */}
                {searchTerm && !selectedCareer && (
                  <div className="absolute z-10 w-full mt-2 bg-white rounded-xl border border-[rgba(0,0,0,0.1)] shadow-lg max-h-[400px] overflow-y-auto">
                    {(() => {
                      const allCareers = careerCategories.flatMap(category => category.careers);
                      const filteredCareers = allCareers.filter(career =>
                        career.name.toLowerCase().includes(searchTerm.toLowerCase())
                      );

                      if (filteredCareers.length === 0) {
                        return (
                          <div className="p-4 text-center text-[#404040]">
                            No se encontraron carreras
                          </div>
                        );
                      }

                      return (
                        <div className="p-2 space-y-1">
                          {filteredCareers.map((career) => (
                            <button
                              key={career.id}
                              onClick={() => {
                                setSelectedCareer(career);
                                setSearchTerm('');
                              }}
                              className="w-full px-3 py-2 rounded-lg text-left hover:bg-[#F0F7FF] transition-all flex items-center justify-between"
                            >
                              <span className="font-medium text-[#1A1A1A]">{career.name}</span>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                career.type === 'university'
                                  ? 'bg-[#E0F2FE] text-[#0052B4]'
                                  : 'bg-[#FEF3C7] text-[#92400E]'
                              }`}>
                                {career.type === 'university' ? 'Universitaria' : 'Técnica'}
                              </span>
                            </button>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                ¿En qué te gustaría especializarte?
              </h1>
              <p className="text-[#404040] mb-8">
                En {selectedCareer?.name || 'tu área'}, estas son las especializaciones más demandadas
              </p>

              {(() => {
                const specializations = getSpecializationsByCareer(selectedCareer?.id || '');

                if (specializations.length === 0) {
                  return (
                    <div className="text-center py-8">
                      <p className="text-[#404040]">
                        No hay especializaciones definidas para esta carrera aún.
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="grid md:grid-cols-1 gap-4 max-h-[500px] overflow-y-auto pr-2">
                    {specializations.map((spec) => (
                      <motion.button
                        key={spec.id}
                        onClick={() => setSpecialization(spec.name)}
                        className={`p-6 rounded-xl border-2 transition-all text-left ${
                          specialization === spec.name
                            ? 'border-[#0052B4] bg-[#F0F7FF]'
                            : 'border-[rgba(0,0,0,0.1)] bg-white hover:border-[#0052B4]'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start gap-4">
                          <Target className="w-8 h-8 text-[#0052B4] flex-shrink-0 mt-1" />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg text-[#1A1A1A] mb-2">
                              {spec.name}
                            </h3>
                            <p className="text-sm text-[#404040] mb-3">
                              {spec.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {spec.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-[#E0F2FE] text-[#0052B4] text-xs rounded-full font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}

          {step === 5 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                ¿Cuántas horas puedes dedicar semanalmente?
              </h1>
              <p className="text-[#404040] mb-8">
                Te ayudaremos a crear un plan realista según tu disponibilidad
              </p>

              <div className="grid md:grid-cols-4 gap-4">
                {['2-4 horas', '5-10 horas', '10-15 horas', '15+ horas'].map((hours) => (
                  <motion.button
                    key={hours}
                    onClick={() => setAvailability(hours)}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      availability === hours
                        ? 'border-[#0052B4] bg-[#F0F7FF]'
                        : 'border-[rgba(0,0,0,0.1)] bg-white hover:border-[#0052B4]'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Clock className="w-8 h-8 text-[#0052B4] mb-3 mx-auto" />
                    <p className="font-bold text-[#1A1A1A] text-center">{hours}</p>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                ¿Cuál es tu nivel de experiencia?
              </h1>
              <p className="text-[#404040] mb-8">
                En {selectedCareer?.name || 'tu área'}
              </p>

              <StaggerContainer className="grid md:grid-cols-3 gap-4">
                <StaggerItem>
                  <ProfileCard
                    icon={<GraduationCap className="w-10 h-10" />}
                    title="Principiante"
                    description="Recién empezando. Poco o nada de experiencia en el área."
                    selected={experienceLevel === 'beginner'}
                    onClick={() => setExperienceLevel('beginner')}
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProfileCard
                    icon={<Code className="w-10 h-10" />}
                    title="Intermedio"
                    description="Tengo algunos conocimientos y práctica en el área."
                    selected={experienceLevel === 'intermediate'}
                    onClick={() => setExperienceLevel('intermediate')}
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProfileCard
                    icon={<Briefcase className="w-10 h-10" />}
                    title="Avanzado"
                    description="Experiencia considerable. Busco especialización."
                    selected={experienceLevel === 'advanced'}
                    onClick={() => setExperienceLevel('advanced')}
                  />
                </StaggerItem>
              </StaggerContainer>
            </div>
          )}

          {step === 6 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                Sube tu CV (Opcional)
              </h1>
              <p className="text-[#404040] mb-8">
                Nuestra IA analizará tu experiencia para personalizar mejor tu ruta
              </p>

              <div className="space-y-6">
                {/* Upload Area */}
                <label className="block">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <div className={`border-2 border-dashed rounded-2xl p-12 cursor-pointer transition-all ${
                    cvFile
                      ? 'border-[#00C853] bg-[#F0FDF4]'
                      : 'border-[rgba(0,0,0,0.2)] hover:border-[#0052B4] hover:bg-[#F0F7FF]'
                  }`}>
                    <div className="flex flex-col items-center">
                      {cvFile ? (
                        <>
                          <FileText className="w-16 h-16 text-[#00C853] mb-4" />
                          <p className="font-semibold text-[#1A1A1A] mb-1">{cvFile.name}</p>
                          <p className="text-sm text-[#404040]">
                            {(cvFile.size / 1024).toFixed(1)} KB
                          </p>
                          <p className="text-xs text-[#00C853] mt-2">✓ Archivo cargado</p>
                        </>
                      ) : (
                        <>
                          <Upload className="w-16 h-16 text-[#404040] mb-4" />
                          <p className="font-semibold text-[#1A1A1A] mb-1">
                            Arrastra tu CV aquí o haz clic para seleccionar
                          </p>
                          <p className="text-sm text-[#404040]">
                            Formatos: PDF, DOC, DOCX (Máx. 5MB)
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </label>

                {/* Skip option */}
                <div className="text-center">
                  <button
                    onClick={() => {
                      updateOnboardingData({
                        userType,
                        selectedCareer,
                        experienceLevel,
                        specialization,
                        availability,
                        cvFile
                      });
                      setStep(7);
                    }}
                    className="text-[#404040] hover:text-[#1A1A1A] text-sm underline"
                  >
                    Saltar este paso
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                Revisa tu perfil antes de continuar
              </h1>
              <p className="text-[#404040] mb-8">
                Nuestra IA analizará tu experiencia para personalizar mejor tu ruta
              </p>

              <div className="space-y-6">
                {/* Upload Area */}
                <label className="block">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <div className={`border-2 border-dashed rounded-2xl p-12 cursor-pointer transition-all ${
                    cvFile
                      ? 'border-[#00C853] bg-[#F0FDF4]'
                      : 'border-[rgba(0,0,0,0.2)] hover:border-[#0052B4] hover:bg-[#F0F7FF]'
                  }`}>
                    <div className="flex flex-col items-center">
                      {cvFile ? (
                        <>
                          <FileText className="w-16 h-16 text-[#00C853] mb-4" />
                          <p className="font-semibold text-[#1A1A1A] mb-1">{cvFile.name}</p>
                          <p className="text-sm text-[#404040]">
                            {(cvFile.size / 1024).toFixed(1)} KB
                          </p>
                          <p className="text-xs text-[#00C853] mt-2">✓ Archivo cargado</p>
                        </>
                      ) : (
                        <>
                          <Upload className="w-16 h-16 text-[#404040] mb-4" />
                          <p className="font-semibold text-[#1A1A1A] mb-1">
                            Arrastra tu CV aquí o haz clic para seleccionar
                          </p>
                          <p className="text-sm text-[#404040]">
                            Formatos: PDF, DOC, DOCX (Máx. 5MB)
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </label>

                {/* Selected Career Summary */}
                <div className="bg-[#F0F7FF] rounded-xl p-5 border border-[#0052B4]/20">
                  <h3 className="font-semibold text-[#1A1A1A] mb-3">Resumen de tu perfil:</h3>
                  <ul className="space-y-2 text-sm text-[#404040]">
                    <li>👤 <strong>Tipo:</strong> {userType === 'student' ? 'Estudiante' : 'Profesional'}</li>
                    <li>📚 <strong>Carrera:</strong> {selectedCareer?.name}</li>
                    <li>🎯 <strong>Especialización:</strong> {specialization}</li>
                    <li>⭐ <strong>Nivel:</strong> {experienceLevel === 'beginner' ? 'Principiante' : experienceLevel === 'intermediate' ? 'Intermedio' : 'Avanzado'}</li>
                    <li>⏰ <strong>Disponibilidad:</strong> {availability}</li>
                  </ul>
                </div>

                {/* Skip option */}
                <div className="text-center">
                  <button
                    onClick={handleContinue}
                    disabled={isSubmitting}
                    className="text-[#404040] hover:text-[#1A1A1A] text-sm underline"
                  >
                    Saltar este paso
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {submitError && step === totalSteps && (
          <div className="mb-4 bg-[#FEE2E2] border border-[#DC2626] text-[#DC2626] px-4 py-3 rounded-xl text-sm">
            {submitError}
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-4">
          <SPButton
            variant="secondary"
            disabled={step === 1 || isSubmitting}
            onClick={() => setStep(step - 1)}
          >
            Anterior
          </SPButton>
          <SPButton
            variant="primary"
            className="flex-1"
            disabled={
              isSubmitting ||
              (step === 1 && !userType) ||
              (step === 2 && !selectedCareer) ||
              (step === 3 && !experienceLevel) ||
              (step === 4 && !specialization) ||
              (step === 5 && !availability)
            }
            onClick={handleContinue}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Generando...
              </span>
            ) : step === totalSteps ? 'Generar Mi Ruta' : 'Continuar'}
          </SPButton>
        </div>
      </div>
    </div>
    </AnimatedPage>
  );
};

export interface Career {
  id: string;
  name: string;
  category: string;
  type: 'university' | 'technical';
}

export interface CareerCategory {
  id: string;
  name: string;
  icon: string;
  careers: Career[];
}

export const careerCategories: CareerCategory[] = [
  {
    id: 'tech',
    name: 'Tecnología e Informática',
    icon: '💻',
    careers: [
      { id: 'software-eng', name: 'Ingeniería de Software', category: 'tech', type: 'university' },
      { id: 'computer-science', name: 'Ciencias de la Computación', category: 'tech', type: 'university' },
      { id: 'systems-eng', name: 'Ingeniería de Sistemas', category: 'tech', type: 'university' },
      { id: 'data-science', name: 'Ciencia de Datos', category: 'tech', type: 'university' },
      { id: 'cybersecurity', name: 'Ciberseguridad', category: 'tech', type: 'university' },
      { id: 'ai-ml', name: 'Inteligencia Artificial y Machine Learning', category: 'tech', type: 'university' },
      { id: 'web-dev', name: 'Desarrollo Web', category: 'tech', type: 'technical' },
      { id: 'mobile-dev', name: 'Desarrollo de Aplicaciones Móviles', category: 'tech', type: 'technical' },
      { id: 'network-admin', name: 'Administración de Redes', category: 'tech', type: 'technical' },
      { id: 'database-admin', name: 'Administración de Bases de Datos', category: 'tech', type: 'technical' },
      { id: 'it-support', name: 'Soporte Técnico TI', category: 'tech', type: 'technical' },
      { id: 'devops', name: 'DevOps', category: 'tech', type: 'technical' }
    ]
  },
  {
    id: 'engineering',
    name: 'Ingenierías',
    icon: '⚙️',
    careers: [
      { id: 'civil-eng', name: 'Ingeniería Civil', category: 'engineering', type: 'university' },
      { id: 'mechanical-eng', name: 'Ingeniería Mecánica', category: 'engineering', type: 'university' },
      { id: 'electrical-eng', name: 'Ingeniería Eléctrica', category: 'engineering', type: 'university' },
      { id: 'industrial-eng', name: 'Ingeniería Industrial', category: 'engineering', type: 'university' },
      { id: 'chemical-eng', name: 'Ingeniería Química', category: 'engineering', type: 'university' },
      { id: 'environmental-eng', name: 'Ingeniería Ambiental', category: 'engineering', type: 'university' },
      { id: 'petroleum-eng', name: 'Ingeniería de Petróleo', category: 'engineering', type: 'university' },
      { id: 'aerospace-eng', name: 'Ingeniería Aeroespacial', category: 'engineering', type: 'university' },
      { id: 'electronics-tech', name: 'Técnico en Electrónica', category: 'engineering', type: 'technical' },
      { id: 'mechanics-tech', name: 'Técnico en Mecánica', category: 'engineering', type: 'technical' },
      { id: 'maintenance-tech', name: 'Técnico en Mantenimiento Industrial', category: 'engineering', type: 'technical' }
    ]
  },
  {
    id: 'health',
    name: 'Salud y Medicina',
    icon: '🏥',
    careers: [
      { id: 'medicine', name: 'Medicina', category: 'health', type: 'university' },
      { id: 'nursing', name: 'Enfermería', category: 'health', type: 'university' },
      { id: 'dentistry', name: 'Odontología', category: 'health', type: 'university' },
      { id: 'pharmacy', name: 'Farmacia', category: 'health', type: 'university' },
      { id: 'nutrition', name: 'Nutrición', category: 'health', type: 'university' },
      { id: 'psychology', name: 'Psicología', category: 'health', type: 'university' },
      { id: 'physical-therapy', name: 'Fisioterapia', category: 'health', type: 'university' },
      { id: 'medical-tech', name: 'Tecnología Médica', category: 'health', type: 'university' },
      { id: 'obstetrics', name: 'Obstetricia', category: 'health', type: 'university' },
      { id: 'nursing-tech', name: 'Técnico en Enfermería', category: 'health', type: 'technical' },
      { id: 'radiology-tech', name: 'Técnico en Radiología', category: 'health', type: 'technical' },
      { id: 'lab-tech', name: 'Técnico de Laboratorio Clínico', category: 'health', type: 'technical' },
      { id: 'pharmacy-tech', name: 'Técnico en Farmacia', category: 'health', type: 'technical' }
    ]
  },
  {
    id: 'business',
    name: 'Negocios y Administración',
    icon: '💼',
    careers: [
      { id: 'business-admin', name: 'Administración de Empresas', category: 'business', type: 'university' },
      { id: 'accounting', name: 'Contabilidad', category: 'business', type: 'university' },
      { id: 'economics', name: 'Economía', category: 'business', type: 'university' },
      { id: 'finance', name: 'Finanzas', category: 'business', type: 'university' },
      { id: 'marketing', name: 'Marketing', category: 'business', type: 'university' },
      { id: 'hr-management', name: 'Gestión de Recursos Humanos', category: 'business', type: 'university' },
      { id: 'international-business', name: 'Negocios Internacionales', category: 'business', type: 'university' },
      { id: 'accounting-tech', name: 'Técnico en Contabilidad', category: 'business', type: 'technical' },
      { id: 'admin-assistant', name: 'Asistente Administrativo', category: 'business', type: 'technical' },
      { id: 'sales-tech', name: 'Técnico en Ventas', category: 'business', type: 'technical' }
    ]
  },
  {
    id: 'design',
    name: 'Diseño y Arte',
    icon: '🎨',
    careers: [
      { id: 'graphic-design', name: 'Diseño Gráfico', category: 'design', type: 'university' },
      { id: 'industrial-design', name: 'Diseño Industrial', category: 'design', type: 'university' },
      { id: 'fashion-design', name: 'Diseño de Modas', category: 'design', type: 'university' },
      { id: 'interior-design', name: 'Diseño de Interiores', category: 'design', type: 'university' },
      { id: 'architecture', name: 'Arquitectura', category: 'design', type: 'university' },
      { id: 'fine-arts', name: 'Bellas Artes', category: 'design', type: 'university' },
      { id: 'ux-ui-design', name: 'Diseño UX/UI', category: 'design', type: 'university' },
      { id: 'photography', name: 'Fotografía', category: 'design', type: 'technical' },
      { id: 'video-editing', name: 'Edición de Video', category: 'design', type: 'technical' },
      { id: 'animation', name: 'Animación Digital', category: 'design', type: 'technical' }
    ]
  },
  {
    id: 'education',
    name: 'Educación',
    icon: '📚',
    careers: [
      { id: 'primary-education', name: 'Educación Primaria', category: 'education', type: 'university' },
      { id: 'secondary-education', name: 'Educación Secundaria', category: 'education', type: 'university' },
      { id: 'special-education', name: 'Educación Especial', category: 'education', type: 'university' },
      { id: 'early-childhood', name: 'Educación Inicial', category: 'education', type: 'university' },
      { id: 'pedagogy', name: 'Pedagogía', category: 'education', type: 'university' },
      { id: 'teaching-tech', name: 'Técnico en Docencia', category: 'education', type: 'technical' }
    ]
  },
  {
    id: 'law',
    name: 'Derecho y Ciencias Sociales',
    icon: '⚖️',
    careers: [
      { id: 'law', name: 'Derecho', category: 'law', type: 'university' },
      { id: 'political-science', name: 'Ciencias Políticas', category: 'law', type: 'university' },
      { id: 'sociology', name: 'Sociología', category: 'law', type: 'university' },
      { id: 'social-work', name: 'Trabajo Social', category: 'law', type: 'university' },
      { id: 'international-relations', name: 'Relaciones Internacionales', category: 'law', type: 'university' },
      { id: 'legal-assistant', name: 'Asistente Legal', category: 'law', type: 'technical' }
    ]
  },
  {
    id: 'communication',
    name: 'Comunicación y Medios',
    icon: '📡',
    careers: [
      { id: 'journalism', name: 'Periodismo', category: 'communication', type: 'university' },
      { id: 'communication', name: 'Comunicación Social', category: 'communication', type: 'university' },
      { id: 'advertising', name: 'Publicidad', category: 'communication', type: 'university' },
      { id: 'public-relations', name: 'Relaciones Públicas', category: 'communication', type: 'university' },
      { id: 'audiovisual-production', name: 'Producción Audiovisual', category: 'communication', type: 'university' },
      { id: 'digital-marketing', name: 'Marketing Digital', category: 'communication', type: 'technical' },
      { id: 'community-manager', name: 'Community Manager', category: 'communication', type: 'technical' }
    ]
  },
  {
    id: 'sciences',
    name: 'Ciencias Naturales',
    icon: '🔬',
    careers: [
      { id: 'biology', name: 'Biología', category: 'sciences', type: 'university' },
      { id: 'chemistry', name: 'Química', category: 'sciences', type: 'university' },
      { id: 'physics', name: 'Física', category: 'sciences', type: 'university' },
      { id: 'mathematics', name: 'Matemáticas', category: 'sciences', type: 'university' },
      { id: 'biotechnology', name: 'Biotecnología', category: 'sciences', type: 'university' },
      { id: 'environmental-science', name: 'Ciencias Ambientales', category: 'sciences', type: 'university' },
      { id: 'lab-tech-science', name: 'Técnico de Laboratorio', category: 'sciences', type: 'technical' }
    ]
  },
  {
    id: 'agriculture',
    name: 'Agronomía y Veterinaria',
    icon: '🌾',
    careers: [
      { id: 'agronomy', name: 'Agronomía', category: 'agriculture', type: 'university' },
      { id: 'veterinary', name: 'Medicina Veterinaria', category: 'agriculture', type: 'university' },
      { id: 'zootechnics', name: 'Zootecnia', category: 'agriculture', type: 'university' },
      { id: 'forestry', name: 'Ingeniería Forestal', category: 'agriculture', type: 'university' },
      { id: 'agricultural-tech', name: 'Técnico Agrícola', category: 'agriculture', type: 'technical' },
      { id: 'vet-assistant', name: 'Asistente Veterinario', category: 'agriculture', type: 'technical' }
    ]
  },
  {
    id: 'hospitality',
    name: 'Turismo y Gastronomía',
    icon: '🍽️',
    careers: [
      { id: 'tourism', name: 'Turismo', category: 'hospitality', type: 'university' },
      { id: 'hotel-management', name: 'Administración Hotelera', category: 'hospitality', type: 'university' },
      { id: 'gastronomy', name: 'Gastronomía', category: 'hospitality', type: 'university' },
      { id: 'professional-chef', name: 'Chef Profesional', category: 'hospitality', type: 'university' },
      { id: 'culinary-arts', name: 'Artes Culinarias', category: 'hospitality', type: 'technical' },
      { id: 'chef', name: 'Chef', category: 'hospitality', type: 'technical' },
      { id: 'pastry', name: 'Repostería y Pastelería', category: 'hospitality', type: 'technical' },
      { id: 'bartending', name: 'Bartending y Mixología', category: 'hospitality', type: 'technical' }
    ]
  },
  {
    id: 'trades',
    name: 'Oficios y Construcción',
    icon: '🔨',
    careers: [
      { id: 'construction-tech', name: 'Técnico en Construcción', category: 'trades', type: 'technical' },
      { id: 'electrician', name: 'Electricista', category: 'trades', type: 'technical' },
      { id: 'plumbing', name: 'Plomería', category: 'trades', type: 'technical' },
      { id: 'carpentry', name: 'Carpintería', category: 'trades', type: 'technical' },
      { id: 'welding', name: 'Soldadura', category: 'trades', type: 'technical' },
      { id: 'hvac', name: 'HVAC (Climatización)', category: 'trades', type: 'technical' },
      { id: 'automotive', name: 'Mecánica Automotriz', category: 'trades', type: 'technical' }
    ]
  }
];

// Helper function to get all careers
export const getAllCareers = (): Career[] => {
  return careerCategories.flatMap(cat => cat.careers);
};

// Helper function to get career by ID
export const getCareerById = (id: string): Career | undefined => {
  return getAllCareers().find(career => career.id === id);
};

// Helper function to get careers by category
export const getCareersByCategory = (categoryId: string): Career[] => {
  const category = careerCategories.find(cat => cat.id === categoryId);
  return category?.careers || [];
};

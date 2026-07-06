const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : 'https://skillpathai-qm8r.onrender.com/api';

class ApiError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

function getToken(): string | null {
  return localStorage.getItem('token');
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let message = 'Error del servidor';
    try {
      const errorBody = await res.json();
      message = errorBody.message || errorBody.error || message;
    } catch {}
    throw new ApiError(message, res.status);
  }

  if (res.status === 204) return {} as T;
  return res.json();
}

async function uploadFile(path: string, file: File): Promise<any> {
  const token = getToken();
  const formData = new FormData();
  formData.append('file', file);

  const headers: Record<string, string> = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers,
    body: formData,
  });

  if (!res.ok) {
    let message = 'Error al subir archivo';
    try {
      const errorBody = await res.json();
      message = errorBody.message || errorBody.error || message;
    } catch {}
    throw new ApiError(message, res.status);
  }

  return res.json();
}

export const api = {
  auth: {
    signup: (data: { name: string; email: string; password: string }) =>
      request<{ user: { id: string; name: string; email: string }; token: string }>('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    login: (data: { email: string; password: string }) =>
      request<{ user: { id: string; name: string; email: string }; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    me: () =>
      request<{ id: string; name: string; email: string; createdAt: string }>('/auth/me'),
  },
  onboarding: {
    submit: (data: {
      userType: string;
      careerId: string;
      experienceLevel: string;
      specialization?: string;
      availability: string;
      assessmentScore?: number | null;
    }) =>
      request<any>('/onboarding/submit', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    getProfile: () =>
      request<{
        id: string;
        userId: string;
        careerId: string | null;
        userType: string | null;
        experienceLevel: string | null;
        availability: string | null;
        cvUrl: string | null;
        assessmentScore: number | null;
        specialization: string | null;
        career: { id: string; name: string; categoryId: string; type: string } | null;
        learningPath: { id: string; modules: any[] } | null;
      }>('/onboarding/profile'),
    uploadCv: (file: File) => uploadFile('/onboarding/upload-cv', file),
  },
  careers: {
    getCategories: () =>
      request<any[]>('/careers/categories'),
    getCareersByCategory: (categoryId: string) =>
      request<any[]>(`/careers/${categoryId}/careers`),
    getSpecializations: (careerId: string) =>
      request<any[]>(`/careers/${careerId}/specializations`),
    getQuestions: (categoryId: string) =>
      request<any[]>(`/careers/${categoryId}/questions`),
    getContent: <T>(type: string, categoryId: string) =>
      request<T>(`/careers/content/${categoryId}/${type}`),
    getModuleContent: (categoryId: string, moduleId: string) =>
      request<any>(`/careers/content/${categoryId}/modules/${moduleId}`),
    getModuleQuestions: (categoryId: string, moduleId: string) =>
      request<any[]>(`/careers/content/${categoryId}/modules/${moduleId}/questions`),
  },
  modules: {
    submitAssessment: (categoryId: string, moduleId: string, answers: { questionId: string; selectedIndex: number }[]) =>
      request<{ score: number; correct: number; total: number; passed: boolean; nextUnlocked: boolean }>(`/onboarding/modules/${categoryId}/${moduleId}/assess`, {
        method: 'POST',
        body: JSON.stringify({ answers }),
      }),
  },
  ai: {
    coach: {
      chat: (messages: { role: string; content: string }[]) => {
        const token = getToken();
        return fetch(`${API_BASE}/ai/coach/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ messages }),
        });
      },
    },
    assessment: {
      generate: (data: {
        careerId: string;
        categoryId: string;
        experienceLevel?: string;
        cvStrengths?: string[];
        cvSkillGaps?: string[];
        cvSummary?: string;
        count?: number;
      }) =>
        request<any[]>('/ai/assessment/generate', {
          method: 'POST',
          body: JSON.stringify(data),
        }),
    },
    plan: {
      generate: (wrongQuestionIds: string[]) =>
        request<any>('/ai/plan/generate', {
          method: 'POST',
          body: JSON.stringify({ wrongQuestionIds }),
        }),
    },
  },
};

export { ApiError };

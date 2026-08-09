export type Profile = {
  id: number;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  avatar_url: string | null;
  github_url: string;
  linkedin_url: string;
  website_url: string;
  cv_url: string | null;
  updated_at: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  image_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string;
};

export type Skill = {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  sort_order: number;
  created_at: string;
};

const TOKEN_KEY = 'portfolio_admin_token';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function getHeaders(isFormData = false): Record<string, string> {
  const headers: Record<string, string> = {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(errorData.error || `HTTP error! status: ${res.status}`);
  }
  return res.json();
}

export const api = {
  // Auth
  async login(email: string, password: string): Promise<{ token: string; user: { email: string } }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await handleResponse<{ token: string; user: { email: string } }>(res);
    setAuthToken(data.token);
    return data;
  },

  logout() {
    clearAuthToken();
  },

  // Profile
  async getProfile(): Promise<Profile | null> {
    const res = await fetch('/api/profile');
    return handleResponse<Profile>(res);
  },

  async updateProfile(data: Partial<Profile>): Promise<Profile> {
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Profile>(res);
  },

  // Projects
  async getProjects(): Promise<Project[]> {
    const res = await fetch('/api/projects');
    return handleResponse<Project[]>(res);
  },

  async createProject(data: Partial<Project>): Promise<Project> {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Project>(res);
  },

  async updateProject(id: string, data: Partial<Project>): Promise<Project> {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Project>(res);
  },

  async deleteProject(id: string): Promise<void> {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    await handleResponse<{ message: string }>(res);
  },

  // Skills
  async getSkills(): Promise<Skill[]> {
    const res = await fetch('/api/skills');
    return handleResponse<Skill[]>(res);
  },

  async createSkill(data: Partial<Skill>): Promise<Skill> {
    const res = await fetch('/api/skills', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Skill>(res);
  },

  async updateSkill(id: string, data: Partial<Skill>): Promise<Skill> {
    const res = await fetch(`/api/skills/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Skill>(res);
  },

  async deleteSkill(id: string): Promise<void> {
    const res = await fetch(`/api/skills/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    await handleResponse<{ message: string }>(res);
  },

  // File / CV Upload
  async uploadCV(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('cv', file);

    const res = await fetch('/api/upload/cv', {
      method: 'POST',
      headers: getHeaders(true),
      body: formData,
    });
    return handleResponse<{ url: string }>(res);
  },

  // Image Upload (Project images, cover photos)
  async uploadImage(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('image', file);

    const res = await fetch('/api/upload/image', {
      method: 'POST',
      headers: getHeaders(true),
      body: formData,
    });
    return handleResponse<{ url: string }>(res);
  },
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

function getAuthHeader() {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  return {};
}

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(getAuthHeader() as Record<string, string>),
    ...(options.headers as Record<string, string> || {}),
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,

  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `API error: ${response.status}`);
  }
  console.log(response)

  return response.json();
}

// ---- Projects ----
export const getProjects = () => fetchApi('/projects');
export const getProject = (id: string) => fetchApi(`/projects/${id}`);
export const createProject = (data: { name: string; description: string; alertThreshold?: number; alertEmail?: string }) =>
  fetchApi('/projects', { method: 'POST', body: JSON.stringify(data) });
export const deleteProject = (id: string) => fetchApi(`/projects/${id}`, { method: 'DELETE' });

// ---- Metrics ----
export const getMetrics = (projectId: string) => fetchApi(`/metrics/${projectId}`);

// ---- Deployments ----
export const getDeployments = (projectId: string) => fetchApi(`/deployments/${projectId}`);

// ---- Users ----
export const getUsers = () => fetchApi('/users');
export const getCurrentUser = () => fetchApi('/users/me');

// ---- Health ----
export const getHealth = () => fetchApi('/health');

// ---- Auth (Mock/Placeholder for login if needed) ----
export const login = async (email: string, password: string) => {
  const response = await fetchApi('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  if (response.accessToken) {
    localStorage.setItem('deploywatch_token', response.accessToken);
  }
  return response;
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('deploywatch_token');
  }
};

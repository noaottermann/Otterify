export const API_BASE_URL = 'https://api.otterify.com';

export const fetchApi = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
};

export const get = async <T>(endpoint: string): Promise<T> => {
  return fetchApi<T>(endpoint, { method: 'GET' });
};

export const post = async <T>(endpoint: string, body: unknown): Promise<T> => {
  return fetchApi<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(body),
  });
};

export const put = async <T>(endpoint: string, body: unknown): Promise<T> => {
  return fetchApi<T>(endpoint, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
};

export const del = async <T>(endpoint: string): Promise<T> => {
  return fetchApi<T>(endpoint, { method: 'DELETE' });
};
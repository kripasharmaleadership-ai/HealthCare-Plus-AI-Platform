export type ApiResponse<T> = {
  data: T;
  metadata?: { request_id?: string; timestamp?: string; model_version?: string };
};

export const baseUrl = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json() as Promise<T>;
}

export async function getApiData<T>(path: string): Promise<ApiResponse<T>> {
  return fetchJson<ApiResponse<T>>(path);
}

export async function postApiData<TBody, TResponse>(path: string, body: TBody): Promise<ApiResponse<TResponse>> {
  return fetchJson<ApiResponse<TResponse>>(path, { method: "POST", body: JSON.stringify(body) });
}

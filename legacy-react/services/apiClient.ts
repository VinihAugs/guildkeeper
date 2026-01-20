import { getToken } from './auth';
import { loadingStore } from './loadingStore';
import { ApiError } from './apiError';
import { handleMockRequest } from './mockBackend';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export async function apiRequest<TResponse>(
  method: HttpMethod,
  url: string,
  options?: { body?: unknown; headers?: Record<string, string> },
): Promise<TResponse> {
  loadingStore.start();
  try {
    const token = getToken();
    const headers: Record<string, string> = {
      ...(options?.headers ?? {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    // Mock API “interceptor”: /api/* resolvido em memória.
    if (url.startsWith('/api/')) {
      void headers;
      const result = await handleMockRequest(method, url, options?.body);
      return result as TResponse;
    }

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: options?.body ? JSON.stringify(options.body) : undefined,
    });

    const contentType = res.headers.get('content-type') ?? '';
    const payload = contentType.includes('application/json') ? await res.json() : await res.text();

    if (!res.ok) {
      const message =
        typeof payload === 'object' && payload && 'message' in payload
          ? String((payload as { message?: unknown }).message ?? '')
          : res.statusText || 'Erro na requisição';
      throw new ApiError(res.status, message, url);
    }

    return payload as TResponse;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(0, 'Falha de rede.', url);
  } finally {
    loadingStore.stop();
  }
}



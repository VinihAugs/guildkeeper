export class ApiError extends Error {
  readonly status: number;
  readonly url: string;

  constructor(status: number, message: string, url: string) {
    super(message);
    this.status = status;
    this.url = url;
  }
}

export function toUserMessage(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 0) return 'Falha de rede. Verifique sua conexão.';
    if (err.status === 404) return 'Recurso não encontrado.';
    if (err.status === 409) return 'Conflito de dados (provável duplicidade).';
    if (err.status >= 500) return 'Erro interno no servidor (simulado).';
    return err.message || `Erro ${err.status}`;
  }
  if (err instanceof Error) return err.message;
  return 'Ocorreu um erro inesperado.';
}



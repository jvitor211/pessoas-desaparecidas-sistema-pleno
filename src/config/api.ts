// Configuração da API usando variáveis de ambiente
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  TIMEOUT: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000,
  RETRY_ATTEMPTS: parseInt(import.meta.env.VITE_API_RETRY_ATTEMPTS) || 3,
  RETRY_DELAY: parseInt(import.meta.env.VITE_API_RETRY_DELAY) || 1000,
};

// Headers padrão para requisições - apenas headers CORS-safe
export const getDefaultHeaders = () => ({
  'Accept': 'application/json',
  // Removidos headers que causam preflight e podem ser rejeitados:
  // - User-Agent (definido pelo browser automaticamente)
  // - X-Requested-With (rejeitado pela API)
  // - Origin/Referer (definidos pelo browser automaticamente)
});

// Configuração de fetch com retry
export const fetchWithRetry = async (
  url: string, 
  options: RequestInit = {}, 
  attempt = 1
): Promise<Response> => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getDefaultHeaders(),
        ...options.headers,
      },
      // Configurações mínimas para evitar problemas CORS
      mode: 'cors',
      credentials: 'omit',
    });

    // Se o erro for 403, não tentar novamente
    if (response.status === 403) {
      throw new Error('Acesso negado pela API. Verifique se a aplicação tem permissão para acessar os dados.');
    }

    // Se for erro de rede (5xx) e ainda temos tentativas, tentar novamente
    if (response.status >= 500 && attempt < API_CONFIG.RETRY_ATTEMPTS) {
      if (import.meta.env.DEV) {
        console.log(`Tentativa ${attempt} falhou. Tentando novamente em ${API_CONFIG.RETRY_DELAY}ms...`);
      }
      await new Promise(resolve => setTimeout(resolve, API_CONFIG.RETRY_DELAY));
      return fetchWithRetry(url, options, attempt + 1);
    }

    return response;
  } catch (error) {
    // Para erros CORS, não tentar novamente
    if (error instanceof Error && error.message.includes('CORS')) {
      throw error;
    }
    
    if (attempt < API_CONFIG.RETRY_ATTEMPTS) {
      if (import.meta.env.DEV) {
        console.log(`Tentativa ${attempt} falhou. Tentando novamente...`);
      }
      await new Promise(resolve => setTimeout(resolve, API_CONFIG.RETRY_DELAY));
      return fetchWithRetry(url, options, attempt + 1);
    }
    throw error;
  }
};

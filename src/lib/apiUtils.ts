import { Person, ApiResponse } from '@/types/person';

/**
 * Normaliza dados de pessoa da API para o formato esperado pela aplicação
 */
export const normalizePerson = (apiPerson: unknown): Person => {
  const person = apiPerson as Record<string, unknown>;
  const ultimaOcorrencia = person.ultimaOcorrencia as Record<string, unknown> | null;
  
  return {
    id: person.id as number,
    nome: person.nome as string,
    dataNascimento: '', // Não disponível na resposta atual
    idade: person.idade as number,
    sexo: person.sexo as string,
    cor: '', // Não disponível na resposta atual
    altura: 0, // Não disponível na resposta atual
    peso: 0, // Não disponível na resposta atual
    olhos: '', // Não disponível na resposta atual
    cabelos: '', // Não disponível na resposta atual
    // Converter boolean vivo para status string
    status: (ultimaOcorrencia?.dataLocalizacao ? 'Localizada' : 'Desaparecida') as 'Desaparecida' | 'Localizada',
    dataDesaparecimento: ultimaOcorrencia?.dtDesaparecimento as string || '',
    localDesaparecimento: ultimaOcorrencia?.localDesaparecimentoConcat as string || '',
    circunstancias: ultimaOcorrencia?.ocorrenciaEntrevDesapDTO ? 
      (ultimaOcorrencia.ocorrenciaEntrevDesapDTO as Record<string, unknown>)?.vestimentasDesaparecido as string || '' : '',
    observacoes: ultimaOcorrencia?.ocorrenciaEntrevDesapDTO ? 
      (ultimaOcorrencia.ocorrenciaEntrevDesapDTO as Record<string, unknown>)?.informacao as string || undefined : undefined,
    foto: person.urlFoto as string | undefined,
    telefoneContato: '', // Não disponível na resposta pública
    responsavel: '', // Não disponível na resposta pública
    boletimOcorrencia: ultimaOcorrencia?.ocoId?.toString() || undefined,
    // Incluir dados completos da ultimaOcorrencia para uso interno
    ultimaOcorrencia: ultimaOcorrencia ? {
      ocoId: ultimaOcorrencia.ocoId as number,
      dtDesaparecimento: ultimaOcorrencia.dtDesaparecimento as string,
      dataLocalizacao: ultimaOcorrencia.dataLocalizacao as string | undefined,
      encontradoVivo: ultimaOcorrencia.encontradoVivo as boolean,
      localDesaparecimentoConcat: ultimaOcorrencia.localDesaparecimentoConcat as string,
      ocorrenciaEntrevDesapDTO: ultimaOcorrencia.ocorrenciaEntrevDesapDTO ? {
        informacao: (ultimaOcorrencia.ocorrenciaEntrevDesapDTO as Record<string, unknown>)?.informacao as string | undefined,
        vestimentasDesaparecido: (ultimaOcorrencia.ocorrenciaEntrevDesapDTO as Record<string, unknown>)?.vestimentasDesaparecido as string | undefined,
      } : undefined
    } : undefined,
  };
};

/**
 * Normaliza resposta de API paginada
 */
export const normalizeApiResponse = (apiResponse: unknown): ApiResponse<Person> => {
  const response = apiResponse as Record<string, unknown>;
  return {
    content: response.content ? (response.content as unknown[]).map(normalizePerson) : [],
    totalElements: (response.totalElements as number) || 0,
    totalPages: (response.totalPages as number) || 0,
    size: (response.size as number) || 0,
    number: (response.number as number) || 0,
  };
};

/**
 * Trata erros da API e retorna mensagem amigável
 */
export const handleApiError = (error: unknown): string => {
  const err = error as Record<string, unknown>;
  
  if (err.response) {
    // Erro com resposta do servidor
    const response = err.response as Record<string, unknown>;
    switch (response.status) {
      case 404:
        return 'Recurso não encontrado';
      case 400:
        return 'Dados inválidos';
      case 500:
        return 'Erro interno do servidor';
      default:
        return `Erro ${response.status}: ${response.statusText}`;
    }
  } else if (err.request) {
    // Erro de rede
    return 'Erro de conexão. Verifique sua internet.';
  } else {
    // Outros erros
    return (err.message as string) || 'Erro desconhecido';
  }
};

import { useState, useCallback } from 'react';
import { Person, ApiResponse, PersonInfo } from '@/types/person';
import { SearchFilters } from '@/components/SearchFilters';
import { toast } from '@/hooks/use-toast';
import { normalizeApiResponse, normalizePerson, handleApiError } from '@/lib/apiUtils';
import { API_CONFIG, fetchWithRetry } from '@/config/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleApiCall = useCallback(async <T>(
    url: string,
    options: RequestInit = {},
    successMessage?: string,
    normalize?: (data: unknown) => T
  ): Promise<T | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchWithRetry(url, options);
      
      if (!response.ok) {

        if (response.status === 403) {
          throw new Error('Acesso negado. A API pode estar restrita ou requer autenticação.');
        }
        throw new Error(`Erro na requisição: ${response.status} - ${response.statusText}`);
      }

      let data = await response.json();
      
      // Aplicar normalização se fornecida
      if (normalize) {
        data = normalize(data);
      }
      
      if (successMessage) {
        toast({
          title: "Sucesso",
          description: successMessage,
        });
      }

      return data;
    } catch (err) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
      
      // Toast mais informativo para erro 403
      if (errorMessage.includes('403') || errorMessage.includes('Acesso negado')) {
        toast({
          title: "Acesso Restrito",
          description: "A API está bloqueando o acesso. Isso pode ser temporário ou requer configuração especial.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Erro",
          description: errorMessage,
          variant: "destructive",
        });
      }
      
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPersons = useCallback(async (
    page = 0, 
    size = 12, 
    filters: SearchFilters = {},
    direcao: 'ASC' | 'DESC' = 'DESC'
  ): Promise<ApiResponse<Person> | null> => {
    const params = new URLSearchParams({
      pagina: page.toString(),
      porPagina: size.toString(),
      direcao,
    });

    // Add filters to params conforme documentação da API
    if (filters.nome) params.append('nome', filters.nome);
    if (filters.status) {
      // API usa DESAPARECIDO/LOCALIZADO
      params.append('status', filters.status.toUpperCase());
    }
    if (filters.sexo) {
      // API usa MASCULINO/FEMININO
      params.append('sexo', filters.sexo.toUpperCase());
    }
    // API suporta faixa etária
    if (filters.faixaIdadeInicial) {
      params.append('faixaIdadeInicial', filters.faixaIdadeInicial.toString());
    }
    if (filters.faixaIdadeFinal) {
      params.append('faixaIdadeFinal', filters.faixaIdadeFinal.toString());
    }
    // Compatibilidade com filtro de idade única (converte para faixa)
    if (filters.idade && !filters.faixaIdadeInicial && !filters.faixaIdadeFinal) {
      params.append('faixaIdadeInicial', filters.idade.toString());
      params.append('faixaIdadeFinal', filters.idade.toString());
    }

    return handleApiCall<ApiResponse<Person>>(
      `${API_CONFIG.BASE_URL}/pessoas/aberto/filtro?${params}`,
      {
        method: 'GET',
        // Endpoint público, sem headers extras
      },
      undefined,
      normalizeApiResponse
    );
  }, [handleApiCall]);

  const fetchPersonById = useCallback(async (id: number): Promise<Person | null> => {
    return handleApiCall<Person>(
      `${API_CONFIG.BASE_URL}/pessoas/${id}`,
      {
        method: 'GET',
        // Endpoint que pode precisar de autenticação, mas vamos tentar sem
      },
      undefined,
      normalizePerson
    );
  }, [handleApiCall]);

  const submitPersonInfo = useCallback(async (info: PersonInfo): Promise<{success: boolean} | null> => {
    try {
      // Primeiro, buscar os detalhes da pessoa para obter o ocoId correto
      const personDetails = await fetchPersonById(info.pessoaId);
      
      if (!personDetails?.ultimaOcorrencia?.ocoId) {
        throw new Error('Não foi possível encontrar o ID da ocorrência para esta pessoa');
      }

      // Preparar parâmetros conforme documentação da API
      const params = new URLSearchParams({
        informacao: info.observacao,
        descricao: info.descricao || 'Informação enviada via sistema web',
        data: new Date().toISOString().split('T')[0], // yyyy-MM-dd
        ocoId: personDetails.ultimaOcorrencia.ocoId.toString(), // usar o ocoId correto
      });

      const formData = new FormData();
      
      // Adicionar fotos se existirem
      if (info.fotos && info.fotos.length > 0) {
        info.fotos.forEach((foto) => {
          formData.append('files', foto);
        });
      }

      const result = await handleApiCall<{ocoId: number; informacao: string; data: string; id: number; anexos: string[] | null}>(
        `${API_CONFIG.BASE_URL}/ocorrencias/informacoes-desaparecido?${params}`,
        {
          method: 'POST',
          body: formData,
        },
        'Informações enviadas com sucesso!'
      );

      return result ? { success: true } : null;
    } catch (error) {
      // Log error for debugging in development only
      if (import.meta.env.DEV) {
        console.error('Erro ao enviar informações:', error);
      }
      return { success: false };
    }
  }, [handleApiCall, fetchPersonById]);

  // Novo: Buscar estatísticas (quantos desaparecidos/localizados)
  const fetchStatistics = useCallback(async () => {
    return handleApiCall<{quantPessoasDesaparecidas: number; quantPessoasEncontradas: number}>(
      `${API_CONFIG.BASE_URL}/pessoas/aberto/estatistico`,
      {
        method: 'GET',
      }
    );
  }, [handleApiCall]);

  // Novo: Buscar pessoas em destaque (com fotos, aleatório)
  const fetchFeaturedPersons = useCallback(async (quantidade = 4) => {
    const params = new URLSearchParams({
      registros: quantidade.toString(),
    });

    return handleApiCall<Person[]>(
      `${API_CONFIG.BASE_URL}/pessoas/aberto/dinamico?${params}`,
      {
        method: 'GET',
      },
      undefined,
      (data: unknown) => (data as unknown[]).map(normalizePerson)
    );
  }, [handleApiCall]);

  return {
    loading,
    error,
    fetchPersons,
    fetchPersonById,
    submitPersonInfo,
    fetchStatistics,
    fetchFeaturedPersons,
  };
};
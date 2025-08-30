import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Person, ApiResponse } from '@/types/person';
import { useApi } from '@/hooks/useApi';
import { SearchFilters, SearchFilters as SearchFiltersType } from '@/components/SearchFilters';
import { PersonCard } from '@/components/PersonCard';
import { PaginationControls } from '@/components/PaginationControls';
import { ApiErrorFallback } from '@/components/ApiErrorFallback';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Search, Users, UserCheck } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { fetchPersons, fetchStatistics, loading, error } = useApi();
  const [persons, setPersons] = useState<Person[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [filters, setFilters] = useState<SearchFiltersType>({});
  const [hasInitialError, setHasInitialError] = useState(false);
  const [statistics, setStatistics] = useState<{quantPessoasDesaparecidas: number; quantPessoasEncontradas: number} | null>(null);
  
  const pageSize = 12;

  const loadStatistics = async () => {
    const stats = await fetchStatistics();
    if (stats) {
      setStatistics(stats);
    }
  };

  useEffect(() => {
    loadPersons(0, filters);
    loadStatistics();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadPersons = async (page: number, searchFilters: SearchFiltersType = {}) => {
    const data = await fetchPersons(page, pageSize, searchFilters);
    if (data) {
      setPersons(data.content);
      setCurrentPage(data.number);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
      setHasInitialError(false);
    } else if (error) {
      // Se é a primeira tentativa e deu erro, marcar como erro inicial
      if (page === 0 && persons.length === 0) {
        setHasInitialError(true);
      }
    }
  };

  const handleSearch = (searchFilters: SearchFiltersType) => {
    setFilters(searchFilters);
    setCurrentPage(0);
    loadPersons(0, searchFilters);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    loadPersons(page, filters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePersonClick = (person: Person) => {
    navigate(`/pessoa/${person.id}`);
  };

  const handleRetry = () => {
    setHasInitialError(false);
    loadPersons(0, filters);
  };

  // Mostrar fallback se houver erro inicial crítico (403, etc)
  if (hasInitialError && error && (error.includes('403') || error.includes('Acesso negado'))) {
    return <ApiErrorFallback error={error} onRetry={handleRetry} loading={loading} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-2">
            <img 
              src="/logo-pjc-mt.png" 
              alt="Logo Polícia Civil MT" 
              className="w-24 h-28 object-contain flex-shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold leading-tight">Pessoas Desaparecidas</h1>
              <p className="text-primary-foreground/90 text-sm md:text-base">
                Sistema de Busca - Polícia Judiciária Civil de Mato Grosso
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Statistics */}
        {statistics && (
          <div className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Pessoas Desaparecidas
                  </CardTitle>
                  <Users className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">
                    {statistics.quantPessoasDesaparecidas.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Em busca ativa
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Pessoas Localizadas
                  </CardTitle>
                  <UserCheck className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {statistics.quantPessoasEncontradas.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Casos resolvidos
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Search Filters */}
        <div className="mb-8">
          <SearchFilters onSearch={handleSearch} loading={loading} />
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">
              {totalElements > 0 
                ? `${totalElements} pessoa${totalElements !== 1 ? 's' : ''} encontrada${totalElements !== 1 ? 's' : ''}`
                : 'Nenhuma pessoa encontrada'
              }
            </h2>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Carregando pessoas...</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && persons.length === 0 && (
          <Card className="text-center py-12">
            <CardContent className="pt-6">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Nenhuma pessoa encontrada</h3>
              <p className="text-muted-foreground mb-4">
                Tente ajustar os filtros de busca ou remova alguns critérios.
              </p>
              <Button onClick={() => handleSearch({})}>
                Limpar Filtros
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Results Grid */}
        {!loading && persons.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {persons.map((person) => (
                <PersonCard
                  key={person.id}
                  person={person}
                  onClick={() => handlePersonClick(person)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalElements={totalElements}
                pageSize={pageSize}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Index;

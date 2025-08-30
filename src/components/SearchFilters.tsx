import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { useState } from "react";

interface SearchFiltersProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

export interface SearchFilters {
  nome?: string;
  status?: 'Desaparecida' | 'Localizada' | 'DESAPARECIDA' | 'LOCALIZADA';
  sexo?: string;
  idade?: number;
  faixaIdadeInicial?: number;
  faixaIdadeFinal?: number;
}

export const SearchFilters = ({ onSearch, loading }: SearchFiltersProps) => {
  const [filters, setFilters] = useState<SearchFilters>({});

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleReset = () => {
    setFilters({});
    onSearch({});
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-card-foreground">Filtros de Busca</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Nome */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Nome</label>
          <Input
            placeholder="Digite o nome..."
            value={filters.nome || ''}
            onChange={(e) => setFilters(prev => ({ ...prev, nome: e.target.value }))}
          />
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Status</label>
          <Select
            value={filters.status || 'all'}
            onValueChange={(value) => setFilters(prev => ({ 
              ...prev, 
              status: value === 'all' ? undefined : value as 'Desaparecida' | 'Localizada'
            }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Desaparecida">Desaparecida</SelectItem>
              <SelectItem value="Localizada">Localizada</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sexo */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Sexo</label>
          <Select
            value={filters.sexo || 'all'}
            onValueChange={(value) => setFilters(prev => ({ 
              ...prev, 
              sexo: value === 'all' ? undefined : value 
            }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Masculino">Masculino</SelectItem>
              <SelectItem value="Feminino">Feminino</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Faixa Etária */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Faixa Etária</label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="De..."
              value={filters.faixaIdadeInicial || ''}
              onChange={(e) => setFilters(prev => ({ 
                ...prev, 
                faixaIdadeInicial: e.target.value ? parseInt(e.target.value) : undefined 
              }))}
            />
            <Input
              type="number"
              placeholder="Até..."
              value={filters.faixaIdadeFinal || ''}
              onChange={(e) => setFilters(prev => ({ 
                ...prev, 
                faixaIdadeFinal: e.target.value ? parseInt(e.target.value) : undefined 
              }))}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button onClick={handleSearch} disabled={loading} className="flex items-center gap-2">
          <Search className="w-4 h-4" />
          Buscar
        </Button>
        <Button variant="outline" onClick={handleReset} disabled={loading}>
          Limpar
        </Button>
      </div>
    </div>
  );
};
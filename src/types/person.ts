export interface Person {
  id: number;
  nome: string;
  dataNascimento: string;
  idade: number;
  sexo: string;
  cor: string;
  altura: number;
  peso: number;
  olhos: string;
  cabelos: string;
  status: 'Desaparecida' | 'Localizada' | 'DESAPARECIDA' | 'LOCALIZADA';
  dataDesaparecimento: string;
  localDesaparecimento: string;
  circunstancias: string;
  observacoes?: string;
  foto?: string;
  telefoneContato: string;
  responsavel: string;
  // Campos para o formulário de informações
  boletimOcorrencia?: string;
  // Campos da API para estruturas aninhadas
  ultimaOcorrencia?: {
    ocoId: number;
    dtDesaparecimento: string;
    dataLocalizacao?: string;
    encontradoVivo: boolean;
    localDesaparecimentoConcat: string;
    ocorrenciaEntrevDesapDTO?: {
      informacao?: string;
      vestimentasDesaparecido?: string;
    };
  };
}

export interface PersonInfo {
  pessoaId: number;
  observacao: string;
  descricao?: string;
  localizacao?: string;
  telefone?: string;
  fotos?: File[];
}

export interface ApiResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
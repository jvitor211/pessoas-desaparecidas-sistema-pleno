import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Person } from '@/types/person';
import { useApi } from '@/hooks/useApi';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  MapPin, 
  Phone, 
  Info,
  MessageSquare 
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const PersonDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fetchPersonById, loading } = useApi();
  const [person, setPerson] = useState<Person | null>(null);

  useEffect(() => {
    if (id) {
      loadPerson(parseInt(id));
    }
  }, [id]);

  const loadPerson = async (personId: number) => {
    const data = await fetchPersonById(personId);
    if (data) {
      setPerson(data);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando informações...</p>
        </div>
      </div>
    );
  }

  if (!person) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Pessoa não encontrada</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar à busca
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header compacto */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate('/')}
              className="bg-background/20 border-primary/50 text-background font-semibold hover:bg-background/30 hover:text-background"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            
            <div className="flex items-center gap-4">
              <img 
                src="/logo-pjc-mt.png" 
                alt="Logo Polícia Civil MT" 
                className="w-20 h-24 object-contain flex-shrink-0"
              />
              <div className="hidden sm:block text-right">
                <div className="text-lg font-bold">Polícia Civil MT</div>
                <div className="text-sm opacity-90">Pessoas Desaparecidas</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Informações da pessoa - fora da área colorida */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-shrink-0">
              <div className="w-40 h-40 rounded-lg overflow-hidden bg-muted border-2 border-border">
                {person.foto ? (
                  <img 
                    src={person.foto} 
                    alt={person.nome}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-20 h-20 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <h1 className="text-3xl font-bold text-foreground">{person.nome}</h1>
                <StatusBadge status={person.status} />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{person.idade} anos • {person.sexo}</span>
                </div>
                {person.dataNascimento && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Nascimento: {formatDate(person.dataNascimento)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informações Básicas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Informações da Pessoa
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="font-medium text-sm text-muted-foreground">Idade:</span>
                    <p className="text-base">{person.idade} anos</p>
                  </div>
                  <div>
                    <span className="font-medium text-sm text-muted-foreground">Sexo:</span>
                    <p className="text-base">{person.sexo}</p>
                  </div>
                </div>
                
                {/* Mostrar características físicas apenas se disponíveis */}
                {(person.altura > 0 || person.peso > 0 || person.cor || person.olhos || person.cabelos) && (
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-3">Características Físicas</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      {person.altura > 0 && (
                        <div>
                          <span className="font-medium">Altura:</span> {person.altura}cm
                        </div>
                      )}
                      {person.peso > 0 && (
                        <div>
                          <span className="font-medium">Peso:</span> {person.peso}kg
                        </div>
                      )}
                      {person.cor && (
                        <div>
                          <span className="font-medium">Cor:</span> {person.cor}
                        </div>
                      )}
                      {person.olhos && (
                        <div>
                          <span className="font-medium">Olhos:</span> {person.olhos}
                        </div>
                      )}
                      {person.cabelos && (
                        <div className="md:col-span-2">
                          <span className="font-medium">Cabelos:</span> {person.cabelos}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Disappearance Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Detalhes do Desaparecimento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {person.dataDesaparecimento && (
                  <div>
                    <span className="font-medium text-sm text-muted-foreground">Data do Desaparecimento:</span>
                    <p className="text-base">{formatDate(person.dataDesaparecimento)}</p>
                  </div>
                )}
                
                {person.localDesaparecimento && (
                  <div>
                    <span className="font-medium text-sm text-muted-foreground">Local:</span>
                    <p className="text-base">{person.localDesaparecimento}</p>
                  </div>
                )}
                
                {person.circunstancias && (
                  <div className="pt-4 border-t">
                    <span className="font-medium text-sm text-muted-foreground">Últimas Informações:</span>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      {person.circunstancias}
                    </p>
                  </div>
                )}
                
                {person.observacoes && (
                  <div className="pt-4 border-t">
                    <span className="font-medium text-sm text-muted-foreground">Observações Adicionais:</span>
                    <p className="text-muted-foreground leading-relaxed mt-2">
                      {person.observacoes}
                    </p>
                  </div>
                )}
                
                {person.boletimOcorrencia && (
                  <div className="pt-4 border-t">
                    <span className="font-medium text-sm text-muted-foreground">Número da Ocorrência:</span>
                    <p className="text-base font-mono">{person.boletimOcorrencia}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact - apenas se houver informações */}
            {(person.responsavel || person.telefoneContato || person.boletimOcorrencia) && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Informações de Contato
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {person.responsavel && (
                    <div>
                      <span className="font-medium text-sm text-muted-foreground">Responsável:</span>
                      <p className="text-base">{person.responsavel}</p>
                    </div>
                  )}
                  {person.telefoneContato && (
                    <div>
                      <span className="font-medium text-sm text-muted-foreground">Telefone:</span>
                      <p className="text-base">{person.telefoneContato}</p>
                    </div>
                  )}
                  {person.boletimOcorrencia && (
                    <div>
                      <span className="font-medium text-sm text-muted-foreground">Número da Ocorrência:</span>
                      <p className="text-base font-mono">{person.boletimOcorrencia}</p>
                    </div>
                  )}
                  
                  {!person.responsavel && !person.telefoneContato && (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground text-sm">
                        Para informações de contato, utilize o sistema oficial da Polícia Civil MT
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Action Button */}
            <Card className="bg-primary-muted border-primary/20">
              <CardContent className="p-6 text-center">
                <Info className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Tem informações?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Se você tem informações sobre esta pessoa, ajude enviando suas observações.
                </p>
                <Button asChild className="w-full">
                  <Link to={`/enviar-informacao/${person.id}`}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Enviar Informação
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonDetail;
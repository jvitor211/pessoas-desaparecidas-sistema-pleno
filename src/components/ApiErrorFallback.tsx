import { AlertTriangle, RefreshCw, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ApiErrorFallbackProps {
  error: string;
  onRetry: () => void;
  loading?: boolean;
}

export const ApiErrorFallback = ({ error, onRetry, loading }: ApiErrorFallbackProps) => {
  const is403Error = error.includes('403') || error.includes('Acesso negado') || error.includes('Forbidden');
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <CardTitle className="text-2xl">
            {is403Error ? 'Acesso Restrito à API' : 'Erro de Conexão'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {is403Error ? (
            <div className="space-y-4">
              <p className="text-center text-muted-foreground">
                A API da Polícia Civil está retornando erro 403 (Acesso Negado). 
                Isso pode acontecer por alguns motivos:
              </p>
              
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">Possíveis causas:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• A API pode estar em manutenção</li>
                  <li>• Pode haver restrições de CORS no servidor</li>
                  <li>• A API pode exigir autenticação especial</li>
                  <li>• Limitações de acesso por IP ou domínio</li>
                </ul>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  Para Desenvolvedores:
                </h4>
                <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
                  Esta aplicação foi desenvolvida para consumir a API oficial. 
                  Em ambiente de produção, configure:
                </p>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                  <li>• Headers de autenticação se necessário</li>
                  <li>• Configuração de CORS no servidor</li>
                  <li>• Proxy reverso se aplicável</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-center text-muted-foreground">
                Não foi possível conectar com a API. Verifique sua conexão com a internet 
                e tente novamente.
              </p>
              <div className="bg-muted p-3 rounded text-sm text-muted-foreground">
                <strong>Erro:</strong> {error}
              </div>
            </div>
          )}

          <div className="flex gap-3 justify-center">
            <Button onClick={onRetry} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Tentar Novamente
            </Button>
            
            <Button variant="outline" asChild>
              <a 
                href="https://abitus-api.geia.vip/swagger-ui/index.html" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Ver API Docs
              </a>
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Sistema desenvolvido para a Polícia Judiciária Civil de Mato Grosso
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

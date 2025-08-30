import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Person, PersonInfo } from '@/types/person';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  ArrowLeft, 
  Upload, 
  X,
  MapPin,
  MessageSquare,
  Phone
} from 'lucide-react';

const informationSchema = z.object({
  observacao: z.string().min(10, 'A observação deve ter pelo menos 10 caracteres'),
  localizacao: z.string().optional(),
  telefone: z.string().optional(),
});

type InformationForm = z.infer<typeof informationSchema>;

const SubmitInfo = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fetchPersonById, submitPersonInfo, loading } = useApi();
  const [person, setPerson] = useState<Person | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const form = useForm<InformationForm>({
    resolver: zodResolver(informationSchema),
    defaultValues: {
      observacao: '',
      localizacao: '',
      telefone: '',
    },
  });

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

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const files = Array.from(event.target.files);
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: InformationForm) => {
    if (!person) return;

    const personInfo: PersonInfo = {
      pessoaId: person.id,
      observacao: data.observacao,
      localizacao: data.localizacao,
      telefone: data.telefone,
      fotos: selectedFiles,
    };

    const result = await submitPersonInfo(personInfo);
    if (result) {
      navigate(`/pessoa/${person.id}`);
    }
  };

  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
    if (match) {
      return [match[1], match[2], match[3]]
        .filter(Boolean)
        .join(match[1] && match[2] ? (match[3] ? '-' : '') : '');
    }
    return value;
  };

  if (loading && !person) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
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
      {/* Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-3">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate(`/pessoa/${person.id}`)}
              className="bg-background/20 border-primary/50 text-background font-semibold hover:bg-background/30 hover:text-background"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </div>
          
          <div className="flex items-center gap-4">
            <img 
              src="/logo-pjc-mt.png" 
              alt="Logo Polícia Civil MT" 
              className="w-20 h-24 object-contain flex-shrink-0"
            />
            <div className="flex items-center gap-3 min-w-0">
              <MessageSquare className="w-6 h-6 flex-shrink-0" />
              <div className="min-w-0">
                <h1 className="text-xl md:text-2xl font-bold leading-tight">Enviar Informação</h1>
                <p className="text-primary-foreground/90 text-sm md:text-base truncate">
                  Sobre: {person.nome}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Suas Informações</CardTitle>
              <p className="text-muted-foreground">
                Compartilhe qualquer informação relevante que possa ajudar na localização desta pessoa.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Observação */}
                <div className="space-y-2">
                  <Label htmlFor="observacao">
                    Observação <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="observacao"
                    placeholder="Descreva detalhadamente as informações que você possui..."
                    rows={4}
                    {...form.register('observacao')}
                  />
                  {form.formState.errors.observacao && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.observacao.message}
                    </p>
                  )}
                </div>

                {/* Localização */}
                <div className="space-y-2">
                  <Label htmlFor="localizacao" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Local onde foi avistada (opcional)
                  </Label>
                  <Input
                    id="localizacao"
                    placeholder="Ex: Rua das Flores, Centro, Cuiabá-MT"
                    {...form.register('localizacao')}
                  />
                </div>

                {/* Telefone */}
                <div className="space-y-2">
                  <Label htmlFor="telefone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Seu telefone para contato (opcional)
                  </Label>
                  <Input
                    id="telefone"
                    placeholder="(65) 99999-9999"
                    {...form.register('telefone')}
                    onChange={(e) => {
                      const formatted = formatPhoneNumber(e.target.value);
                      e.target.value = formatted;
                      form.setValue('telefone', formatted);
                    }}
                  />
                </div>

                {/* Upload de fotos */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Fotos (opcional)
                  </Label>
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                        id="photo-upload"
                      />
                      <label 
                        htmlFor="photo-upload" 
                        className="cursor-pointer flex flex-col items-center gap-2"
                      >
                        <Upload className="w-8 h-8 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Clique para selecionar fotos
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Formatos aceitos: JPG, PNG, GIF
                        </p>
                      </label>
                    </div>

                    {/* Preview das fotos selecionadas */}
                    {selectedFiles.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="relative">
                            <img
                              src={URL.createObjectURL(file)}
                              alt={`Foto ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg border"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                              onClick={() => handleRemoveFile(index)}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(`/pessoa/${person.id}`)}
                    disabled={loading}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? 'Enviando...' : 'Enviar Informação'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubmitInfo;
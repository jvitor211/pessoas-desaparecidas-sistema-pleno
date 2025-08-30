import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: 'Desaparecida' | 'Localizada' | 'DESAPARECIDA' | 'LOCALIZADA';
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  // Normalizar status para exibição
  const normalizedStatus = status.toLowerCase() === 'desaparecida' || status === 'DESAPARECIDA' 
    ? 'Desaparecida' 
    : 'Localizada';
  
  const isDesaparecida = status.toLowerCase() === 'desaparecida' || status === 'DESAPARECIDA';
  
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        isDesaparecida
          ? "bg-missing text-missing-foreground" 
          : "bg-found text-found-foreground",
        className
      )}
    >
      {normalizedStatus}
    </span>
  );
};
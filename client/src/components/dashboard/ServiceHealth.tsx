import { Badge } from "@/components/ui/badge";

interface Service {
  name: string;
  status: string;
  uptime: string;
  latency: string;
  errorRate: string;
}

interface ServiceHealthProps {
  services: Service[];
}

export function ServiceHealth({ services }: ServiceHealthProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25 border-emerald-500/20";
      case "warning": return "bg-amber-500/15 text-amber-500 hover:bg-amber-500/25 border-amber-500/20";
      case "critical": return "bg-red-500/15 text-red-500 hover:bg-red-500/25 border-red-500/20";
      default: return "bg-slate-500/15 text-slate-500";
    }
  };

  return (
    <div className="space-y-4">
      {services.map((service) => (
        <div key={service.name} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${
              service.status === 'healthy' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
              service.status === 'warning' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 
              'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'
            }`} />
            <div>
              <p className="text-sm font-medium font-mono">{service.name}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Production</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="text-right hidden sm:block">
              <span className="text-muted-foreground block">Uptime</span>
              <span>{service.uptime}</span>
            </div>
            <div className="text-right w-16">
              <span className="text-muted-foreground block">Latency</span>
              <span className={parseInt(service.latency) > 200 ? "text-amber-500" : ""}>{service.latency}</span>
            </div>
            <Badge variant="outline" className={`ml-2 font-normal ${getStatusColor(service.status)}`}>
              {service.status}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MoreHorizontal } from "lucide-react";

interface MetricsPanelProps {
  title: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
  description?: string;
}

export function MetricsPanel({ title, description, children, className, action }: MetricsPanelProps) {
  return (
    <div className={cn("rounded-lg border border-border bg-card text-card-foreground shadow-sm flex flex-col h-full", className)}>
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-sm tracking-tight">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
        <div className="flex items-center gap-2">
          {action}
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="p-4 flex-1 min-h-0">
        {children}
      </div>
    </div>
  );
}

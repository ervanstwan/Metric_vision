interface LogEntry {
  id: number;
  timestamp: string;
  level: string;
  service: string;
  message: string;
}

interface LogViewerProps {
  logs: LogEntry[];
}

export function LogViewer({ logs }: LogViewerProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case "INFO": return "text-blue-400";
      case "WARN": return "text-amber-400";
      case "ERROR": return "text-red-400";
      case "DEBUG": return "text-purple-400";
      default: return "text-slate-400";
    }
  };

  return (
    <div className="font-mono text-xs h-full overflow-hidden flex flex-col bg-background/50 rounded-md border border-border p-2">
      <div className="flex-1 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-2 hover:bg-muted/50 p-0.5 rounded cursor-default group">
            <span className="text-muted-foreground w-16 shrink-0 opacity-70">{log.timestamp}</span>
            <span className={`w-12 shrink-0 font-bold ${getLevelColor(log.level)}`}>{log.level}</span>
            <span className="text-accent-foreground/80 w-32 shrink-0 truncate hidden sm:block" title={log.service}>{log.service}</span>
            <span className="text-foreground group-hover:text-white transition-colors">{log.message}</span>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-muted-foreground italic p-2">No logs to display...</div>
        )}
      </div>
      <div className="mt-2 pt-2 border-t border-border flex items-center gap-2">
        <span className="text-emerald-500 animate-pulse">●</span>
        <span className="text-muted-foreground">Live tailing...</span>
      </div>
    </div>
  );
}

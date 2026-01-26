import { DashboardShell } from "@/components/layout/DashboardShell";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Bell, CheckCircle2 } from "lucide-react";

export default function Alerts() {
  const alerts = [
    { id: 1, name: "High CPU Usage", severity: "critical", service: "auth-service", time: "2m ago", status: "firing" },
    { id: 2, name: "Database Connection Timeout", severity: "critical", service: "data-pipeline", time: "5m ago", status: "firing" },
    { id: 3, name: "High Latency Detected", severity: "warning", service: "notification-worker", time: "12m ago", status: "resolved" },
    { id: 4, name: "API Error Rate Spike", severity: "warning", service: "payment-gateway", time: "45m ago", status: "resolved" },
  ];

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Alert Center</h1>
          <p className="text-muted-foreground">Manage and respond to system alerts and notifications.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border p-4 rounded-lg flex items-center gap-4 shadow-sm border-l-4 border-l-red-500">
            <AlertTriangle className="h-8 w-8 text-red-500" />
            <div>
              <p className="text-xs text-muted-foreground uppercase font-bold">Firing</p>
              <h3 className="text-xl font-bold">2 Alerts</h3>
            </div>
          </div>
          <div className="bg-card border border-border p-4 rounded-lg flex items-center gap-4 shadow-sm border-l-4 border-l-amber-500">
            <Bell className="h-8 w-8 text-amber-500" />
            <div>
              <p className="text-xs text-muted-foreground uppercase font-bold">Silenced</p>
              <h3 className="text-xl font-bold">0 Alerts</h3>
            </div>
          </div>
          <div className="bg-card border border-border p-4 rounded-lg flex items-center gap-4 shadow-sm border-l-4 border-l-emerald-500">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            <div>
              <p className="text-xs text-muted-foreground uppercase font-bold">Resolved (24h)</p>
              <h3 className="text-xl font-bold">14 Alerts</h3>
            </div>
          </div>
        </div>

        <MetricsPanel title="Active Alerts">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 rounded-md border border-border bg-muted/20 hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`h-2 w-2 rounded-full ${alert.severity === 'critical' ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-amber-500'}`} />
                  <div>
                    <h4 className="font-mono text-sm font-bold">{alert.name}</h4>
                    <p className="text-xs text-muted-foreground">{alert.service} • {alert.time}</p>
                  </div>
                </div>
                <Badge variant={alert.status === 'firing' ? 'destructive' : 'outline'} className="capitalize">
                  {alert.status}
                </Badge>
              </div>
            ))}
          </div>
        </MetricsPanel>
      </div>
    </DashboardShell>
  );
}

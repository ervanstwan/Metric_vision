import { DashboardShell } from "@/components/layout/DashboardShell";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { LogViewer } from "@/components/dashboard/LogViewer";
import { useMetrics } from "@/lib/mock-data";

export default function Logs() {
  const { logs } = useMetrics();

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Log Explorer</h1>
          <p className="text-muted-foreground">Centralized logs from all running services and infrastructure.</p>
        </div>

        <MetricsPanel title="Cluster Logs" className="flex-1 min-h-[600px]">
          <LogViewer logs={logs} />
        </MetricsPanel>
      </div>
    </DashboardShell>
  );
}

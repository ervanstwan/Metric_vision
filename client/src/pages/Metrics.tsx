import { DashboardShell } from "@/components/layout/DashboardShell";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { TimeSeriesChart } from "@/components/charts/TimeSeriesChart";
import { useMetrics } from "@/lib/mock-data";
import { useState, useEffect } from "react";

export default function Metrics() {
  const { systemMetrics } = useMetrics();
  const [data, setData] = useState(systemMetrics);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const nextPoint = {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          cpu: Math.floor(Math.random() * 40) + 20,
          memory: Math.floor(Math.random() * 30) + 40,
          requests: Math.floor(Math.random() * 1000) + 500,
          errors: Math.floor(Math.random() * 5),
          latency: Math.floor(Math.random() * 50) + 10,
        };
        return [...prev.slice(1), nextPoint];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Metrics Explorer</h1>
          <p className="text-muted-foreground">Deep dive into time-series data and system performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MetricsPanel title="CPU Load Distribution" description="Per-core utilization across the cluster">
            <TimeSeriesChart data={data} dataKey="cpu" color="hsl(var(--primary))" height={300} unit="%" />
          </MetricsPanel>
          <MetricsPanel title="Memory Allocation" description="Heap and non-heap memory usage">
            <TimeSeriesChart data={data} dataKey="memory" color="hsl(var(--chart-2))" height={300} unit="GB" />
          </MetricsPanel>
          <MetricsPanel title="Network Throughput" description="Incoming and outgoing traffic volume">
            <TimeSeriesChart data={data} dataKey="requests" color="hsl(var(--chart-4))" height={300} />
          </MetricsPanel>
          <MetricsPanel title="System Latency" description="P95/P99 latency distribution">
            <TimeSeriesChart data={data} dataKey="latency" color="hsl(var(--chart-3))" height={300} unit="ms" />
          </MetricsPanel>
        </div>
      </div>
    </DashboardShell>
  );
}

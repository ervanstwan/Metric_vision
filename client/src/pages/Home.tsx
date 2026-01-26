import { DashboardShell } from "@/components/layout/DashboardShell";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { TimeSeriesChart } from "@/components/charts/TimeSeriesChart";
import { ServiceHealth } from "@/components/dashboard/ServiceHealth";
import { LogViewer } from "@/components/dashboard/LogViewer";
import { useMetrics } from "@/lib/mock-data";
import { Activity, Cpu, Database, Globe } from "lucide-react";
import { useState, useEffect } from "react";

// Mock animated number for "live" feel
function AnimatedNumber({ value, unit = "" }: { value: number, unit?: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  
  useEffect(() => {
    const interval = setInterval(() => {
      // Small jitter to simulate live reading
      const jitter = Math.random() > 0.5 ? 1 : -1;
      setDisplayValue(prev => {
        const next = prev + jitter;
        // Keep within reasonable bounds of original value +/- 5
        if (Math.abs(next - value) > 5) return value;
        return next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [value]);

  return <span>{displayValue}{unit}</span>;
}

export default function Home() {
  const { systemMetrics, services, logs } = useMetrics();
  const [data, setData] = useState(systemMetrics);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const last = prev[prev.length - 1];
        const nextTime = new Date();
        const nextPoint = {
          time: nextTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Cpu className="h-12 w-12 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">CPU Usage</p>
            <h2 className="text-2xl font-bold font-mono mt-1 text-foreground">
              <AnimatedNumber value={data[data.length - 1]?.cpu || 42} unit="%" />
            </h2>
          </div>
          <div className="mt-4 h-1 w-full bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-500" style={{ width: `${data[data.length - 1]?.cpu || 42}%` }} />
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Activity className="h-12 w-12 text-emerald-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Memory</p>
            <h2 className="text-2xl font-bold font-mono mt-1 text-foreground">
              <AnimatedNumber value={data[data.length - 1]?.memory || 64} unit="GB" />
            </h2>
          </div>
           <div className="mt-4 h-1 w-full bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${data[data.length - 1]?.memory || 64}%` }} />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Globe className="h-12 w-12 text-purple-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Total Requests</p>
            <h2 className="text-2xl font-bold font-mono mt-1 text-foreground">
              2.4M
            </h2>
          </div>
          <div className="mt-2 text-xs text-emerald-500 flex items-center">
            ↑ 12% vs last hour
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Database className="h-12 w-12 text-amber-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Active Pods</p>
            <h2 className="text-2xl font-bold font-mono mt-1 text-foreground">
              <AnimatedNumber value={128} />
            </h2>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            3 pods pending
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[500px]">
        {/* Main Chart Section - Spans 2 cols */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          <MetricsPanel title="System Traffic (RPS)" className="flex-1 min-h-[300px]" description="Incoming HTTP requests across all load balancers">
             <TimeSeriesChart 
               data={data} 
               dataKey="requests" 
               color="hsl(var(--primary))" 
               gradientColor="hsl(var(--primary))"
               height={250}
             />
          </MetricsPanel>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[250px]">
            <MetricsPanel title="Latency (P99)" className="flex-1">
              <TimeSeriesChart 
                data={data} 
                dataKey="latency" 
                color="hsl(var(--chart-3))" 
                unit="ms"
                height={150}
              />
            </MetricsPanel>
            <MetricsPanel title="Error Rate" className="flex-1">
               <TimeSeriesChart 
                data={data} 
                dataKey="errors" 
                color="hsl(var(--destructive))" 
                height={150}
              />
            </MetricsPanel>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6 flex flex-col h-full">
           <MetricsPanel title="Service Status" className="shrink-0">
             <ServiceHealth services={services} />
           </MetricsPanel>

           <MetricsPanel title="Live Logs" className="flex-1 min-h-[300px] overflow-hidden">
             <LogViewer logs={logs} />
           </MetricsPanel>
        </div>
      </div>
    </DashboardShell>
  );
}

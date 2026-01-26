import { DashboardShell } from "@/components/layout/DashboardShell";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { ServiceHealth } from "@/components/dashboard/ServiceHealth";
import { useMetrics } from "@/lib/mock-data";

export default function Services() {
  const { services } = useMetrics();

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Service Directory</h1>
          <p className="text-muted-foreground">Monitor health and performance of individual microservices.</p>
        </div>

        <MetricsPanel title="All Services" className="w-full">
          <ServiceHealth services={services} />
        </MetricsPanel>
      </div>
    </DashboardShell>
  );
}

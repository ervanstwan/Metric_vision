export function useMetrics() {
  // Simulate fetching metrics
  const generateData = (points: number) => {
    const data = [];
    const now = new Date();
    for (let i = points; i >= 0; i--) {
      data.push({
        time: new Date(now.getTime() - i * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        cpu: Math.floor(Math.random() * 40) + 20,
        memory: Math.floor(Math.random() * 30) + 40,
        requests: Math.floor(Math.random() * 1000) + 500,
        errors: Math.floor(Math.random() * 5),
        latency: Math.floor(Math.random() * 50) + 10,
      });
    }
    return data;
  };

  const initialData = generateData(30);

  return {
    systemMetrics: initialData,
    services: [
      { name: "auth-service", status: "healthy", uptime: "99.99%", latency: "45ms", errorRate: "0.01%" },
      { name: "payment-gateway", status: "healthy", uptime: "99.95%", latency: "120ms", errorRate: "0.05%" },
      { name: "notification-worker", status: "warning", uptime: "98.50%", latency: "350ms", errorRate: "1.2%" },
      { name: "data-pipeline", status: "critical", uptime: "85.00%", latency: "1200ms", errorRate: "5.4%" },
      { name: "frontend-proxy", status: "healthy", uptime: "99.99%", latency: "12ms", errorRate: "0.00%" },
    ],
    logs: [
      { id: 1, timestamp: "10:45:01", level: "INFO", service: "auth-service", message: "User login successful: uid=4829" },
      { id: 2, timestamp: "10:45:03", level: "INFO", service: "payment-gateway", message: "Processing transaction: tx_99283" },
      { id: 3, timestamp: "10:45:05", level: "WARN", service: "notification-worker", message: "Retry limit reached for email delivery" },
      { id: 4, timestamp: "10:45:12", level: "ERROR", service: "data-pipeline", message: "Connection timeout: db_shard_04" },
      { id: 5, timestamp: "10:45:15", level: "INFO", service: "frontend-proxy", message: "GET /api/v1/dashboard 200 45ms" },
      { id: 6, timestamp: "10:45:18", level: "INFO", service: "auth-service", message: "Token refreshed: uid=2291" },
      { id: 7, timestamp: "10:45:22", level: "DEBUG", service: "payment-gateway", message: "Webhook received: stripe_evt_293" },
      { id: 8, timestamp: "10:45:25", level: "ERROR", service: "data-pipeline", message: "Failed to commit offset: partition_2" },
    ]
  };
}

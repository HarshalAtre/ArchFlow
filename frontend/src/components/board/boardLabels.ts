import type { BoardElementType } from "../../types/board";

export function labelForType(type: BoardElementType): string {
  const labels: Record<BoardElementType, string> = {
    "api-gateway": "API Gateway",
    "auth-service": "Authentication Service",
    "background-worker": "Background Worker",
    cache: "Cache",
    cdn: "CDN",
    client: "Client",
    "data-warehouse": "Data Warehouse",
    database: "Database",
    dns: "DNS",
    "event-bus": "Event Bus / Stream",
    "external-api": "External API",
    "load-balancer": "Load Balancer",
    monitoring: "Monitoring / Logging",
    "notification-service": "Notification Service",
    "object-storage": "Object Storage",
    queue: "Queue",
    "reverse-proxy": "Reverse Proxy",
    scheduler: "Scheduler / Cron",
    "search-engine": "Search Engine",
    service: "Service",
    "stream-processor": "Stream Processor",
    text: "Text",
    waf: "WAF / Firewall",
  };

  return labels[type];
}

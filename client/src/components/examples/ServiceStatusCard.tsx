import { ServiceStatusCard } from "../ServiceStatusCard";

export default function ServiceStatusCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <ServiceStatusCard
        name="Order Service"
        status="success"
        lastCheck="2s ago"
        responseTime="45ms"
      />
      <ServiceStatusCard
        name="Inventory Service"
        status="processing"
        lastCheck="1s ago"
        responseTime="89ms"
      />
      <ServiceStatusCard
        name="Notification Service"
        status="success"
        lastCheck="3s ago"
        responseTime="23ms"
      />
    </div>
  );
}

import { ServiceStatusCard } from "@/components/ServiceStatusCard";
import { Card } from "@/components/ui/card";

export default function Services() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Service Health</h1>
        <p className="text-muted-foreground">
          Monitor the health and performance of microservices
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceStatusCard
          name="Order Service"
          status="success"
          lastCheck="2s ago"
          responseTime="45ms"
        />
        <ServiceStatusCard
          name="Inventory Service"
          status="success"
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

      <Card className="p-6">
        <h2 className="text-lg font-medium mb-4">Service Architecture</h2>
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-medium mb-2">Order Service</h3>
            <p className="text-muted-foreground">
              Handles order creation, validation, and orchestration. Publishes ORDER_CREATED events to the message bus.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Inventory Service</h3>
            <p className="text-muted-foreground">
              Listens for ORDER_CREATED events, checks product availability, and publishes INVENTORY_CONFIRMED or INVENTORY_FAILED events.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Notification Service</h3>
            <p className="text-muted-foreground">
              Listens for all order-related events and sends notifications to customers about order status updates.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

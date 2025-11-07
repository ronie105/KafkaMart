import { EventLogViewer, type EventLog } from "@/components/EventLogViewer";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

//todo: remove mock functionality
const mockEvents: EventLog[] = [
  {
    id: "1",
    timestamp: "14:32:45",
    service: "OrderService",
    eventType: "ORDER_CREATED",
    message: "Order ORD-2024-005 created for Alice Johnson",
    level: "info",
  },
  {
    id: "2",
    timestamp: "14:32:46",
    service: "InventoryService",
    eventType: "INVENTORY_CHECK",
    message: "Checking inventory for 3 items in order ORD-2024-005",
    level: "info",
  },
  {
    id: "3",
    timestamp: "14:32:47",
    service: "InventoryService",
    eventType: "INVENTORY_CONFIRMED",
    message: "All items available for order ORD-2024-005",
    level: "success",
  },
  {
    id: "4",
    timestamp: "14:32:48",
    service: "PaymentService",
    eventType: "PAYMENT_PROCESSING",
    message: "Processing payment of $249.99 for order ORD-2024-005",
    level: "info",
  },
  {
    id: "5",
    timestamp: "14:32:50",
    service: "PaymentService",
    eventType: "PAYMENT_CONFIRMED",
    message: "Payment successful for order ORD-2024-005",
    level: "success",
  },
  {
    id: "6",
    timestamp: "14:32:51",
    service: "NotificationService",
    eventType: "NOTIFICATION_SENT",
    message: "Order confirmation sent to customer Alice Johnson",
    level: "success",
  },
  {
    id: "7",
    timestamp: "14:29:12",
    service: "OrderService",
    eventType: "ORDER_CREATED",
    message: "Order ORD-2024-004 created for Bob Smith",
    level: "info",
  },
  {
    id: "8",
    timestamp: "14:29:13",
    service: "InventoryService",
    eventType: "INVENTORY_CHECK",
    message: "Checking inventory for 1 items in order ORD-2024-004",
    level: "info",
  },
];

export default function EventLogs() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Event Logs</h1>
        <p className="text-muted-foreground">
          Real-time event stream across all microservices
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search events..."
          className="pl-9"
          data-testid="input-search-events"
        />
      </div>

      <EventLogViewer events={mockEvents} maxHeight="600px" />
    </div>
  );
}

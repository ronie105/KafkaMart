import { EventLogViewer, type EventLog } from "../EventLogViewer";

const mockEvents: EventLog[] = [
  {
    id: "1",
    timestamp: "14:32:01",
    service: "OrderService",
    eventType: "ORDER_CREATED",
    message: "Order ORD-2024-001 created for Alice Johnson",
    level: "info",
  },
  {
    id: "2",
    timestamp: "14:32:02",
    service: "InventoryService",
    eventType: "INVENTORY_CHECK",
    message: "Checking inventory for 3 items",
    level: "info",
  },
  {
    id: "3",
    timestamp: "14:32:03",
    service: "InventoryService",
    eventType: "INVENTORY_CONFIRMED",
    message: "All items available",
    level: "success",
  },
];

export default function EventLogViewerExample() {
  return (
    <div className="p-8">
      <EventLogViewer events={mockEvents} />
    </div>
  );
}

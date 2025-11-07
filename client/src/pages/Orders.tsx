import { OrderCard } from "@/components/OrderCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

//todo: remove mock functionality
const mockOrders = [
  {
    orderId: "ORD-2024-005",
    timestamp: "1 min ago",
    stage: "payment" as const,
    customerName: "Alice Johnson",
    items: 3,
    total: "$249.99",
  },
  {
    orderId: "ORD-2024-004",
    timestamp: "3 mins ago",
    stage: "inventory" as const,
    customerName: "Bob Smith",
    items: 1,
    total: "$89.99",
  },
  {
    orderId: "ORD-2024-003",
    timestamp: "10 mins ago",
    stage: "fulfilled" as const,
    customerName: "Carol White",
    items: 5,
    total: "$459.50",
  },
  {
    orderId: "ORD-2024-002",
    timestamp: "25 mins ago",
    stage: "fulfilled" as const,
    customerName: "David Brown",
    items: 2,
    total: "$129.99",
  },
];

export default function Orders() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Orders</h1>
          <p className="text-muted-foreground">
            View and manage all orders in the pipeline
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-order">
          <Plus className="h-4 w-4" />
          New Order
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {mockOrders.map((order) => (
          <OrderCard
            key={order.orderId}
            {...order}
            onRetry={() => console.log(`Retry ${order.orderId}`)}
            onCancel={() => console.log(`Cancel ${order.orderId}`)}
          />
        ))}
      </div>
    </div>
  );
}

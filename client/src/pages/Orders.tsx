import { OrderCard } from "@/components/OrderCard";
import { Button } from "@/components/ui/button";
import { Plus, Package } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { Link } from "wouter";
import type { PipelineStage } from "@/components/OrderPipelineProgress";

export default function Orders() {
  const { orders, connected } = useWebSocket();

  const formatTimestamp = (timestamp: Date | string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return date.toLocaleDateString();
  };

  const formattedOrders = orders.map((order) => ({
    orderId: order.id,
    timestamp: formatTimestamp(order.createdAt),
    stage: order.stage as PipelineStage,
    failedStage: order.failedStage as PipelineStage | undefined,
    customerName: order.customerName,
    items: order.items,
    total: `$${parseFloat(order.total).toFixed(2)}`,
  }));

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-semibold">Orders</h1>
            {connected && (
              <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400 animate-pulse"></span>
                Live
              </span>
            )}
          </div>
          <p className="text-muted-foreground">
            View and manage all orders in the pipeline
          </p>
        </div>
        <Link href="/">
          <Button className="gap-2" data-testid="button-create-order">
            <Plus className="h-4 w-4" />
            New Order
          </Button>
        </Link>
      </div>

      {formattedOrders.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No orders yet</p>
          <p className="text-sm">Create your first order to see it here</p>
          <Link href="/">
            <Button className="mt-4 gap-2" data-testid="button-create-first-order">
              <Plus className="h-4 w-4" />
              Create Order
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {formattedOrders.map((order) => (
            <OrderCard
              key={order.orderId}
              {...order}
              onRetry={() => console.log(`Retry ${order.orderId}`)}
              onCancel={() => console.log(`Cancel ${order.orderId}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

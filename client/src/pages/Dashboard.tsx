import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { ServiceStatusCard } from "@/components/ServiceStatusCard";
import { OrderCard } from "@/components/OrderCard";
import { EventLogViewer, type EventLog } from "@/components/EventLogViewer";
import { OrderForm } from "@/components/OrderForm";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { PipelineStage } from "@/components/OrderPipelineProgress";

export default function Dashboard() {
  const { orders, events, connected } = useWebSocket();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateOrder = async (orderData: { customerName: string; items: number; total: number }) => {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/orders", {
        customerName: orderData.customerName,
        items: orderData.items,
        total: orderData.total.toString(),
        stage: "submitted",
      });

      toast({
        title: "Order Created",
        description: `Order for ${orderData.customerName} has been submitted to the pipeline`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create order",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimestamp = (timestamp: Date | string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return date.toLocaleDateString();
  };

  const formatEventTimestamp = (timestamp: Date | string): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", { hour12: false });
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

  const formattedEvents: EventLog[] = events.map((event) => ({
    id: event.id,
    timestamp: formatEventTimestamp(event.timestamp),
    service: event.service,
    eventType: event.eventType,
    message: event.message,
    level: event.level as "info" | "warning" | "error" | "success",
  }));

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.stage !== "fulfilled" && !o.failedStage).length,
    completed: orders.filter((o) => o.stage === "fulfilled").length,
    failed: orders.filter((o) => o.failedStage).length,
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Order Pipeline Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time monitoring of event-driven microservices
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Orders"
          value={stats.total}
          trend={{ value: 12, direction: "up" }}
          icon={<Package className="h-6 w-6" />}
        />
        <StatCard
          label="Pending"
          value={stats.pending}
          icon={<Clock className="h-6 w-6" />}
        />
        <StatCard
          label="Completed"
          value={stats.completed}
          trend={{ value: 8, direction: "up" }}
          icon={<CheckCircle className="h-6 w-6" />}
        />
        <StatCard
          label="Failed"
          value={stats.failed}
          icon={<XCircle className="h-6 w-6" />}
        />
      </div>

      <div>
        <h2 className="text-lg font-medium mb-4">Service Health</h2>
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium">Recent Orders</h2>
              {connected && (
                <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400 animate-pulse"></span>
                  Live
                </span>
              )}
            </div>
            {formattedOrders.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No orders yet. Create your first order to see it here!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {formattedOrders.slice(0, 4).map((order) => (
                  <OrderCard
                    key={order.orderId}
                    {...order}
                    onRetry={() => console.log(`Retry ${order.orderId}`)}
                  />
                ))}
              </div>
            )}
          </div>

          <EventLogViewer events={formattedEvents.slice(0, 10)} />
        </div>

        <div>
          <OrderForm onSubmit={handleCreateOrder} />
        </div>
      </div>
    </div>
  );
}

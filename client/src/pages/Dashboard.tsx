import { useState, useEffect } from "react";
import { StatCard } from "@/components/StatCard";
import { ServiceStatusCard } from "@/components/ServiceStatusCard";
import { OrderCard } from "@/components/OrderCard";
import { EventLogViewer, type EventLog } from "@/components/EventLogViewer";
import { OrderForm } from "@/components/OrderForm";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";
import type { PipelineStage } from "@/components/OrderPipelineProgress";

//todo: remove mock functionality
interface Order {
  orderId: string;
  timestamp: string;
  stage: PipelineStage;
  failedStage?: PipelineStage;
  customerName: string;
  items: number;
  total: string;
}

export default function Dashboard() {
  //todo: remove mock functionality
  const [orders, setOrders] = useState<Order[]>([
    {
      orderId: "ORD-2024-003",
      timestamp: "2 mins ago",
      stage: "payment",
      customerName: "Alice Johnson",
      items: 3,
      total: "$249.99",
    },
    {
      orderId: "ORD-2024-002",
      timestamp: "5 mins ago",
      stage: "fulfilled",
      customerName: "Bob Smith",
      items: 1,
      total: "$89.99",
    },
  ]);

  //todo: remove mock functionality
  const [events, setEvents] = useState<EventLog[]>([
    {
      id: "1",
      timestamp: "14:32:01",
      service: "OrderService",
      eventType: "ORDER_CREATED",
      message: "Order ORD-2024-003 created for Alice Johnson",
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
      message: "All items available in stock",
      level: "success",
    },
  ]);

  //todo: remove mock functionality
  const handleCreateOrder = (orderData: { customerName: string; items: number; total: number }) => {
    const newOrderId = `ORD-2024-${String(orders.length + 1).padStart(3, "0")}`;
    const now = new Date();
    const timestamp = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

    const newOrder: Order = {
      orderId: newOrderId,
      timestamp: "Just now",
      stage: "submitted",
      customerName: orderData.customerName,
      items: orderData.items,
      total: `$${orderData.total.toFixed(2)}`,
    };

    setOrders([newOrder, ...orders]);

    const newEvent: EventLog = {
      id: String(events.length + 1),
      timestamp,
      service: "OrderService",
      eventType: "ORDER_CREATED",
      message: `Order ${newOrderId} created for ${orderData.customerName}`,
      level: "success",
    };

    setEvents([newEvent, ...events]);

    //todo: remove mock functionality - simulate pipeline progression
    setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === newOrderId ? { ...o, stage: "inventory" as PipelineStage } : o
        )
      );
      setEvents((prev) => [
        {
          id: String(prev.length + 1),
          timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
          service: "InventoryService",
          eventType: "INVENTORY_CHECK",
          message: `Checking inventory for ${orderData.items} items`,
          level: "info",
        },
        ...prev,
      ]);
    }, 1500);

    setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === newOrderId ? { ...o, stage: "payment" as PipelineStage } : o
        )
      );
      setEvents((prev) => [
        {
          id: String(prev.length + 1),
          timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
          service: "PaymentService",
          eventType: "PAYMENT_PROCESSING",
          message: `Processing payment of ${orderData.total.toFixed(2)}`,
          level: "info",
        },
        ...prev,
      ]);
    }, 3000);

    setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === newOrderId ? { ...o, stage: "fulfilled" as PipelineStage } : o
        )
      );
      setEvents((prev) => [
        {
          id: String(prev.length + 1),
          timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
          service: "NotificationService",
          eventType: "ORDER_FULFILLED",
          message: `Order ${newOrderId} fulfilled successfully`,
          level: "success",
        },
        ...prev,
      ]);
    }, 4500);
  };

  //todo: remove mock functionality
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.stage !== "fulfilled").length,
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
            <h2 className="text-lg font-medium mb-4">Recent Orders</h2>
            <div className="grid grid-cols-1 gap-4">
              {orders.slice(0, 4).map((order) => (
                <OrderCard
                  key={order.orderId}
                  {...order}
                  onRetry={() => console.log(`Retry ${order.orderId}`)}
                />
              ))}
            </div>
          </div>

          <EventLogViewer events={events.slice(0, 10)} />
        </div>

        <div>
          <OrderForm onSubmit={handleCreateOrder} />
        </div>
      </div>
    </div>
  );
}

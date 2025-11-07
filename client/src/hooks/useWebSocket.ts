import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import type { Order, Event } from "@shared/schema";

interface WebSocketData {
  orders: Order[];
  events: Event[];
  connected: boolean;
}

export function useWebSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [data, setData] = useState<WebSocketData>({
    orders: [],
    events: [],
    connected: false,
  });

  useEffect(() => {
    const socketInstance = io(window.location.origin, {
      transports: ["websocket", "polling"],
    });

    socketInstance.on("connect", () => {
      console.log("[WebSocket] Connected");
      setData((prev) => ({ ...prev, connected: true }));
    });

    socketInstance.on("disconnect", () => {
      console.log("[WebSocket] Disconnected");
      setData((prev) => ({ ...prev, connected: false }));
    });

    socketInstance.on("initial-data", (initialData: { orders: Order[]; events: Event[] }) => {
      console.log("[WebSocket] Received initial data", initialData);
      setData((prev) => ({
        ...prev,
        orders: initialData.orders,
        events: initialData.events,
      }));
    });

    socketInstance.on("order-update", ({ order, event }: { order: Order; event: Event }) => {
      console.log("[WebSocket] Order update", order, event);
      
      setData((prev) => {
        const existingOrderIndex = prev.orders.findIndex((o) => o.id === order?.id);
        let updatedOrders = [...prev.orders];

        if (order) {
          if (existingOrderIndex >= 0) {
            updatedOrders[existingOrderIndex] = order;
          } else {
            updatedOrders = [order, ...updatedOrders];
          }
        }

        const updatedEvents = event ? [event, ...prev.events].slice(0, 100) : prev.events;

        return {
          ...prev,
          orders: updatedOrders,
          events: updatedEvents,
        };
      });
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return { ...data, socket };
}

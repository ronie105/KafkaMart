import { Server as SocketIOServer } from "socket.io";
import type { Server } from "http";
import { eventBus } from "./event-bus";
import { storage } from "./storage";

export function setupWebSocket(httpServer: Server) {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("[WebSocket] Client connected:", socket.id);

    // Send initial data when client connects
    (async () => {
      try {
        const [orders, events] = await Promise.all([
          storage.getAllOrders(),
          storage.getAllEvents(),
        ]);

        socket.emit("initial-data", {
          orders,
          events: events.slice(0, 50), // Send last 50 events
        });
      } catch (error) {
        console.error("[WebSocket] Error sending initial data:", error);
      }
    })();

    // Listen to all events from the event bus and broadcast to clients
    const eventHandler = async (event: any) => {
      try {
        // Get the updated order if it exists
        const order = await storage.getOrder(event.orderId);
        
        // Get the latest event from storage
        const events = await storage.getAllEvents();
        const latestEvent = events[0];

        // Broadcast to all connected clients
        io.emit("order-update", {
          order,
          event: latestEvent,
        });
      } catch (error) {
        console.error("[WebSocket] Error broadcasting event:", error);
      }
    };

    eventBus.subscribeAll(eventHandler);

    socket.on("disconnect", () => {
      console.log("[WebSocket] Client disconnected:", socket.id);
    });
  });

  console.log("[WebSocket] Server initialized");
  return io;
}

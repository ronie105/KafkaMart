import { EventEmitter } from "events";
import { storage } from "./storage";
import type { InsertEvent } from "@shared/schema";

export interface OrderEvent {
  orderId: string;
  eventType: string;
  data: any;
  service: string;
}

class EventBus extends EventEmitter {
  constructor() {
    super();
    this.setMaxListeners(50); // Support multiple listeners per event
  }

  async publish(event: OrderEvent): Promise<void> {
    // Store event in database
    const eventLog: InsertEvent = {
      service: event.service,
      eventType: event.eventType,
      message: this.formatMessage(event),
      level: this.getEventLevel(event.eventType),
      orderId: event.orderId,
    };

    await storage.createEvent(eventLog);

    // Emit to subscribers
    this.emit(event.eventType, event);
    this.emit("*", event); // Wildcard for all events
  }

  subscribe(eventType: string, handler: (event: OrderEvent) => void): void {
    this.on(eventType, handler);
  }

  subscribeAll(handler: (event: OrderEvent) => void): void {
    this.on("*", handler);
  }

  private formatMessage(event: OrderEvent): string {
    switch (event.eventType) {
      case "ORDER_CREATED":
        return `Order ${event.orderId} created for ${event.data.customerName}`;
      case "INVENTORY_CHECK_STARTED":
        return `Checking inventory for ${event.data.items} items in order ${event.orderId}`;
      case "INVENTORY_CONFIRMED":
        return `Inventory confirmed for order ${event.orderId}`;
      case "INVENTORY_FAILED":
        return `Insufficient inventory for order ${event.orderId}`;
      case "PAYMENT_PROCESSING":
        return `Processing payment of $${event.data.total} for order ${event.orderId}`;
      case "PAYMENT_CONFIRMED":
        return `Payment confirmed for order ${event.orderId}`;
      case "PAYMENT_FAILED":
        return `Payment failed for order ${event.orderId}`;
      case "ORDER_FULFILLED":
        return `Order ${event.orderId} fulfilled successfully`;
      case "ORDER_FAILED":
        return `Order ${event.orderId} failed at ${event.data.stage}`;
      case "NOTIFICATION_SENT":
        return `Notification sent to ${event.data.customerName} for order ${event.orderId}`;
      default:
        return `${event.eventType} for order ${event.orderId}`;
    }
  }

  private getEventLevel(eventType: string): "info" | "warning" | "error" | "success" {
    if (eventType.includes("FAILED") || eventType.includes("ERROR")) {
      return "error";
    }
    if (eventType.includes("CONFIRMED") || eventType.includes("FULFILLED")) {
      return "success";
    }
    if (eventType.includes("WARNING")) {
      return "warning";
    }
    return "info";
  }
}

export const eventBus = new EventBus();

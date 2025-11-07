import { storage } from "../storage";
import { eventBus } from "../event-bus";
import type { InsertOrder } from "@shared/schema";

export class OrderService {
  async createOrder(orderData: InsertOrder) {
    // Create order in database
    const order = await storage.createOrder(orderData);

    // Publish ORDER_CREATED event
    await eventBus.publish({
      orderId: order.id,
      eventType: "ORDER_CREATED",
      data: {
        customerName: order.customerName,
        items: order.items,
        total: order.total,
      },
      service: "OrderService",
    });

    return order;
  }

  async getOrder(orderId: string) {
    return await storage.getOrder(orderId);
  }

  async getAllOrders() {
    return await storage.getAllOrders();
  }

  async updateOrderStage(orderId: string, stage: string, failedStage?: string) {
    return await storage.updateOrderStage(orderId, stage, failedStage);
  }

  initialize() {
    // Listen for inventory confirmation to move to payment
    eventBus.subscribe("INVENTORY_CONFIRMED", async (event) => {
      await this.updateOrderStage(event.orderId, "payment");
      
      // Trigger payment processing
      const order = await this.getOrder(event.orderId);
      if (order) {
        await eventBus.publish({
          orderId: event.orderId,
          eventType: "PAYMENT_PROCESSING",
          data: {
            total: order.total,
          },
          service: "PaymentService",
        });

        // Simulate payment processing delay
        setTimeout(async () => {
          await eventBus.publish({
            orderId: event.orderId,
            eventType: "PAYMENT_CONFIRMED",
            data: {
              total: order.total,
            },
            service: "PaymentService",
          });
        }, 1000);
      }
    });

    // Listen for payment confirmation to fulfill order
    eventBus.subscribe("PAYMENT_CONFIRMED", async (event) => {
      await this.updateOrderStage(event.orderId, "fulfilled");
      
      await eventBus.publish({
        orderId: event.orderId,
        eventType: "ORDER_FULFILLED",
        data: {},
        service: "OrderService",
      });
    });

    // Listen for inventory or payment failures
    eventBus.subscribe("INVENTORY_FAILED", async (event) => {
      await this.updateOrderStage(event.orderId, "inventory", "inventory");
      
      await eventBus.publish({
        orderId: event.orderId,
        eventType: "ORDER_FAILED",
        data: { stage: "inventory" },
        service: "OrderService",
      });
    });

    eventBus.subscribe("PAYMENT_FAILED", async (event) => {
      await this.updateOrderStage(event.orderId, "payment", "payment");
      
      await eventBus.publish({
        orderId: event.orderId,
        eventType: "ORDER_FAILED",
        data: { stage: "payment" },
        service: "OrderService",
      });
    });

    console.log("[OrderService] Initialized and listening for events");
  }
}

export const orderService = new OrderService();

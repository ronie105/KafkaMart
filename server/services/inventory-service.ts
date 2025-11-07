import { storage } from "../storage";
import { eventBus } from "../event-bus";

export class InventoryService {
  initialize() {
    eventBus.subscribe("ORDER_CREATED", async (event) => {
      const { orderId, data } = event;

      // Publish inventory check started
      await eventBus.publish({
        orderId,
        eventType: "INVENTORY_CHECK_STARTED",
        data: {
          items: data.items,
        },
        service: "InventoryService",
      });

      // Simulate inventory check delay
      setTimeout(async () => {
        // Check if inventory is available
        const isAvailable = await storage.checkInventoryAvailable(data.items);

        if (isAvailable) {
          // Update order stage
          await storage.updateOrderStage(orderId, "inventory");

          // Publish inventory confirmed event
          await eventBus.publish({
            orderId,
            eventType: "INVENTORY_CONFIRMED",
            data: {
              items: data.items,
            },
            service: "InventoryService",
          });
        } else {
          // Publish inventory failed event
          await eventBus.publish({
            orderId,
            eventType: "INVENTORY_FAILED",
            data: {
              items: data.items,
              reason: "Insufficient stock",
            },
            service: "InventoryService",
          });
        }
      }, 800);
    });

    console.log("[InventoryService] Initialized and listening for ORDER_CREATED events");
  }

  async getInventory() {
    return await storage.getAllInventory();
  }
}

export const inventoryService = new InventoryService();

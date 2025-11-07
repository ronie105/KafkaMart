import { orderService } from "./order-service";
import { inventoryService } from "./inventory-service";
import { notificationService } from "./notification-service";

export function initializeServices() {
  console.log("[Services] Initializing microservices...");
  
  orderService.initialize();
  inventoryService.initialize();
  notificationService.initialize();
  
  console.log("[Services] All microservices initialized successfully");
}

export { orderService, inventoryService, notificationService };

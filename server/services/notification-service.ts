import { eventBus } from "../event-bus";
import { storage } from "../storage";

export class NotificationService {
  initialize() {
    // Listen to all order events and send notifications
    const notificationEvents = [
      "ORDER_CREATED",
      "INVENTORY_CONFIRMED",
      "PAYMENT_CONFIRMED",
      "ORDER_FULFILLED",
      "ORDER_FAILED",
    ];

    notificationEvents.forEach((eventType) => {
      eventBus.subscribe(eventType, async (event) => {
        const order = await storage.getOrder(event.orderId);
        if (order) {
          await this.sendNotification(event.orderId, eventType, order.customerName);
        }
      });
    });

    console.log("[NotificationService] Initialized and listening for order events");
  }

  private async sendNotification(orderId: string, eventType: string, customerName: string) {
    // Simulate sending notification (email, SMS, push notification, etc.)
    const notificationMessage = this.getNotificationMessage(eventType);

    await eventBus.publish({
      orderId,
      eventType: "NOTIFICATION_SENT",
      data: {
        customerName,
        message: notificationMessage,
        channel: "email",
      },
      service: "NotificationService",
    });
  }

  private getNotificationMessage(eventType: string): string {
    switch (eventType) {
      case "ORDER_CREATED":
        return "Your order has been received and is being processed";
      case "INVENTORY_CONFIRMED":
        return "Items are in stock and reserved for your order";
      case "PAYMENT_CONFIRMED":
        return "Payment successful - your order is being prepared";
      case "ORDER_FULFILLED":
        return "Your order has been fulfilled and is ready for shipment";
      case "ORDER_FAILED":
        return "We encountered an issue with your order - please contact support";
      default:
        return `Order status update: ${eventType}`;
    }
  }
}

export const notificationService = new NotificationService();

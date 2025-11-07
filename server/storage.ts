import {
  type Order,
  type InsertOrder,
  type Event,
  type InsertEvent,
  type Inventory,
  type InsertInventory,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getAllOrders(): Promise<Order[]>;
  updateOrderStage(id: string, stage: string, failedStage?: string): Promise<Order | undefined>;

  // Events
  createEvent(event: InsertEvent): Promise<Event>;
  getAllEvents(): Promise<Event[]>;
  getEventsByOrderId(orderId: string): Promise<Event[]>;

  // Inventory
  createInventoryItem(item: InsertInventory): Promise<Inventory>;
  getInventoryItem(id: string): Promise<Inventory | undefined>;
  getAllInventory(): Promise<Inventory[]>;
  updateInventoryQuantity(id: string, quantity: number): Promise<Inventory | undefined>;
  checkInventoryAvailable(itemsNeeded: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private orders: Map<string, Order>;
  private events: Map<string, Event>;
  private inventory: Map<string, Inventory>;

  constructor() {
    this.orders = new Map();
    this.events = new Map();
    this.inventory = new Map();
    
    // Initialize with some mock inventory
    this.initializeInventory();
  }

  private initializeInventory() {
    const mockItems: InsertInventory[] = [
      { productName: "Product A", quantity: 100 },
      { productName: "Product B", quantity: 50 },
      { productName: "Product C", quantity: 75 },
    ];

    mockItems.forEach((item) => {
      const id = randomUUID();
      const inventoryItem: Inventory = {
        id,
        productName: item.productName,
        quantity: item.quantity ?? 0,
      };
      this.inventory.set(id, inventoryItem);
    });
  }

  // Orders
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = `ORD-${Date.now()}-${randomUUID().slice(0, 8)}`;
    const order: Order = {
      ...insertOrder,
      id,
      total: insertOrder.total.toString(),
      createdAt: new Date(),
      failedStage: insertOrder.failedStage || null,
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async updateOrderStage(
    id: string,
    stage: string,
    failedStage?: string
  ): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      const updated = { ...order, stage, failedStage: failedStage || null };
      this.orders.set(id, updated);
      return updated;
    }
    return undefined;
  }

  // Events
  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      ...insertEvent,
      id,
      timestamp: new Date(),
      orderId: insertEvent.orderId || null,
    };
    this.events.set(id, event);
    return event;
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
  }

  async getEventsByOrderId(orderId: string): Promise<Event[]> {
    return Array.from(this.events.values())
      .filter((event) => event.orderId === orderId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  // Inventory
  async createInventoryItem(item: InsertInventory): Promise<Inventory> {
    const id = randomUUID();
    const inventoryItem: Inventory = {
      id,
      productName: item.productName,
      quantity: item.quantity ?? 0,
    };
    this.inventory.set(id, inventoryItem);
    return inventoryItem;
  }

  async getInventoryItem(id: string): Promise<Inventory | undefined> {
    return this.inventory.get(id);
  }

  async getAllInventory(): Promise<Inventory[]> {
    return Array.from(this.inventory.values());
  }

  async updateInventoryQuantity(
    id: string,
    quantity: number
  ): Promise<Inventory | undefined> {
    const item = this.inventory.get(id);
    if (item) {
      const updated = { ...item, quantity };
      this.inventory.set(id, updated);
      return updated;
    }
    return undefined;
  }

  async checkInventoryAvailable(itemsNeeded: number): Promise<boolean> {
    const allItems = Array.from(this.inventory.values());
    const totalAvailable = allItems.reduce((sum, item) => sum + item.quantity, 0);
    return totalAvailable >= itemsNeeded;
  }
}

export const storage = new MemStorage();

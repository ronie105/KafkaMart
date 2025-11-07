import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface OrderFormProps {
  onSubmit: (order: {
    customerName: string;
    items: number;
    total: number;
  }) => void | Promise<void>;
}

export function OrderForm({ onSubmit }: OrderFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [items, setItems] = useState("");
  const [total, setTotal] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName && items && total && !isSubmitting) {
      setIsSubmitting(true);
      try {
        await onSubmit({
          customerName,
          items: parseInt(items),
          total: parseFloat(total),
        });
        setCustomerName("");
        setItems("");
        setTotal("");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <Card className="p-8" data-testid="card-order-form">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-2">Create New Order</h3>
          <p className="text-sm text-muted-foreground">
            Submit a new order to the event-driven pipeline
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="customerName">Customer Name</Label>
            <Input
              id="customerName"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="John Doe"
              required
              data-testid="input-customer-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="items">Number of Items</Label>
            <Input
              id="items"
              type="number"
              min="1"
              value={items}
              onChange={(e) => setItems(e.target.value)}
              placeholder="3"
              required
              data-testid="input-items"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="total">Order Total ($)</Label>
            <Input
              id="total"
              type="number"
              min="0"
              step="0.01"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              placeholder="99.99"
              required
              data-testid="input-total"
            />
          </div>
        </div>

        <Button 
          type="submit" 
          className="w-full gap-2" 
          disabled={isSubmitting}
          data-testid="button-create-order"
        >
          <Plus className="h-4 w-4" />
          {isSubmitting ? "Creating..." : "Create Order"}
        </Button>
      </form>
    </Card>
  );
}

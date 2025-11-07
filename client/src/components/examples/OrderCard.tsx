import { OrderCard } from "../OrderCard";

export default function OrderCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <OrderCard
        orderId="ORD-2024-001"
        timestamp="2 mins ago"
        stage="payment"
        customerName="Alice Johnson"
        items={3}
        total="$249.99"
        onRetry={() => console.log("Retry clicked")}
      />
      <OrderCard
        orderId="ORD-2024-002"
        timestamp="5 mins ago"
        stage="fulfilled"
        customerName="Bob Smith"
        items={1}
        total="$89.99"
      />
    </div>
  );
}

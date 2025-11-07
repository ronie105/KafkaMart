import { OrderForm } from "../OrderForm";

export default function OrderFormExample() {
  return (
    <div className="p-8 max-w-2xl">
      <OrderForm
        onSubmit={(order) => {
          console.log("Order submitted:", order);
        }}
      />
    </div>
  );
}

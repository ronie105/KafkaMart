import { OrderPipelineProgress } from "../OrderPipelineProgress";

export default function OrderPipelineProgressExample() {
  return (
    <div className="p-8 space-y-8">
      <div className="p-4 border rounded-lg">
        <p className="text-sm font-medium mb-4">Current: Payment</p>
        <OrderPipelineProgress currentStage="payment" />
      </div>
      <div className="p-4 border rounded-lg">
        <p className="text-sm font-medium mb-4">Failed at Inventory</p>
        <OrderPipelineProgress currentStage="inventory" failedStage="inventory" />
      </div>
    </div>
  );
}

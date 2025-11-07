import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OrderPipelineProgress, type PipelineStage } from "./OrderPipelineProgress";
import { Package, Calendar } from "lucide-react";

interface OrderCardProps {
  orderId: string;
  timestamp: string;
  stage: PipelineStage;
  failedStage?: PipelineStage;
  customerName: string;
  items: number;
  total: string;
  onRetry?: () => void;
  onCancel?: () => void;
}

export function OrderCard({
  orderId,
  timestamp,
  stage,
  failedStage,
  customerName,
  items,
  total,
  onRetry,
  onCancel,
}: OrderCardProps) {
  return (
    <Card className="p-6 space-y-4" data-testid={`card-order-${orderId}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-semibold" data-testid={`text-order-id-${orderId}`}>
              Order #{orderId}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{timestamp}</span>
          </div>
        </div>
      </div>

      <OrderPipelineProgress currentStage={stage} failedStage={failedStage} />

      <div className="grid grid-cols-3 gap-3 pt-2">
        <div>
          <p className="text-xs text-muted-foreground">Customer</p>
          <p className="text-sm font-medium">{customerName}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Items</p>
          <p className="text-sm font-medium tabular-nums">{items}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-sm font-medium tabular-nums">{total}</p>
        </div>
      </div>

      {(onRetry || onCancel) && (
        <div className="flex gap-2 pt-2">
          {onRetry && (
            <Button size="sm" variant="outline" onClick={onRetry} data-testid={`button-retry-${orderId}`}>
              Retry
            </Button>
          )}
          {onCancel && (
            <Button size="sm" variant="outline" onClick={onCancel} data-testid={`button-cancel-${orderId}`}>
              Cancel
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}

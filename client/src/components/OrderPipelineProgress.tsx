import { Check } from "lucide-react";

export type PipelineStage = "submitted" | "inventory" | "payment" | "fulfilled";

interface OrderPipelineProgressProps {
  currentStage: PipelineStage;
  failedStage?: PipelineStage;
}

const stages: { key: PipelineStage; label: string }[] = [
  { key: "submitted", label: "Submitted" },
  { key: "inventory", label: "Inventory Check" },
  { key: "payment", label: "Payment" },
  { key: "fulfilled", label: "Fulfilled" },
];

export function OrderPipelineProgress({ currentStage, failedStage }: OrderPipelineProgressProps) {
  const currentIndex = stages.findIndex((s) => s.key === currentStage);
  const failedIndex = failedStage ? stages.findIndex((s) => s.key === failedStage) : -1;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        {stages.map((stage, index) => {
          const isCompleted = index < currentIndex || (index === currentIndex && currentStage === "fulfilled");
          const isCurrent = index === currentIndex && currentStage !== "fulfilled";
          const isFailed = index === failedIndex;

          return (
            <div key={stage.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`
                    h-8 w-8 rounded-full border-2 flex items-center justify-center
                    ${isFailed ? "border-red-500 bg-red-500/10" : ""}
                    ${isCompleted && !isFailed ? "border-green-500 bg-green-500" : ""}
                    ${isCurrent && !isFailed ? "border-primary bg-primary/10 animate-pulse" : ""}
                    ${!isCompleted && !isCurrent && !isFailed ? "border-border bg-background" : ""}
                  `}
                  data-testid={`stage-${stage.key}`}
                >
                  {isCompleted && !isFailed && (
                    <Check className="h-4 w-4 text-white" />
                  )}
                  {isFailed && (
                    <span className="text-red-500 font-bold text-sm">✕</span>
                  )}
                </div>
                <p className={`text-xs mt-2 text-center ${isCurrent ? "font-medium" : "text-muted-foreground"}`}>
                  {stage.label}
                </p>
              </div>
              {index < stages.length - 1 && (
                <div
                  className={`h-0.5 flex-1 -mx-2 ${
                    index < currentIndex ? "bg-green-500" : "bg-border"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

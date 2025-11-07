import { Card } from "@/components/ui/card";
import { StatusBadge, type Status } from "./StatusBadge";
import { Activity } from "lucide-react";

interface ServiceStatusCardProps {
  name: string;
  status: Status;
  lastCheck: string;
  responseTime?: string;
}

export function ServiceStatusCard({
  name,
  status,
  lastCheck,
  responseTime,
}: ServiceStatusCardProps) {
  return (
    <Card className="p-4" data-testid={`card-service-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-muted-foreground" />
            <h3 className="font-medium" data-testid={`text-service-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              {name}
            </h3>
          </div>
          <StatusBadge status={status} />
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground">Last Check</p>
            <p className="font-medium tabular-nums">{lastCheck}</p>
          </div>
          {responseTime && (
            <div>
              <p className="text-muted-foreground">Response Time</p>
              <p className="font-medium tabular-nums">{responseTime}</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

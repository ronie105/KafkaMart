import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export interface EventLog {
  id: string;
  timestamp: string;
  service: string;
  eventType: string;
  message: string;
  level: "info" | "warning" | "error" | "success";
}

interface EventLogViewerProps {
  events: EventLog[];
  maxHeight?: string;
}

const levelColors = {
  info: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  warning: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
  error: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
  success: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
};

export function EventLogViewer({ events, maxHeight = "400px" }: EventLogViewerProps) {
  return (
    <Card className="overflow-hidden" data-testid="card-event-log">
      <div className="px-4 py-3 border-b">
        <h3 className="font-medium">Live Event Stream</h3>
        <p className="text-sm text-muted-foreground">Real-time event processing across services</p>
      </div>
      <ScrollArea className={`max-h-[${maxHeight}]`}>
        <div className="divide-y">
          {events.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground">
              <p>No events yet. Start creating orders to see event flow.</p>
            </div>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                className="px-4 py-3 font-mono text-sm hover-elevate"
                data-testid={`event-${event.id}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-muted-foreground tabular-nums text-xs whitespace-nowrap mt-0.5">
                    {event.timestamp}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {event.service}
                  </Badge>
                  <Badge variant="outline" className={`text-xs ${levelColors[event.level]}`}>
                    {event.eventType}
                  </Badge>
                  <span className="flex-1">{event.message}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}

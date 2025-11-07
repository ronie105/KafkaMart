import { useState } from "react";
import { EventLogViewer, type EventLog } from "@/components/EventLogViewer";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";

export default function EventLogs() {
  const { events, connected } = useWebSocket();
  const [searchQuery, setSearchQuery] = useState("");

  const formatEventTimestamp = (timestamp: Date | string): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", { hour12: false });
  };

  const formattedEvents: EventLog[] = events.map((event) => ({
    id: event.id,
    timestamp: formatEventTimestamp(event.timestamp),
    service: event.service,
    eventType: event.eventType,
    message: event.message,
    level: event.level as "info" | "warning" | "error" | "success",
  }));

  const filteredEvents = searchQuery
    ? formattedEvents.filter(
        (event) =>
          event.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.eventType.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : formattedEvents;

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Event Logs</h1>
          <p className="text-muted-foreground">
            Real-time event stream across all microservices
          </p>
        </div>
        {connected && (
          <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400 animate-pulse"></span>
            Live
          </span>
        )}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search events..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-events"
        />
      </div>

      {filteredEvents.length === 0 && searchQuery && (
        <div className="text-center py-12 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No events found matching "{searchQuery}"</p>
        </div>
      )}

      <EventLogViewer events={filteredEvents} maxHeight="600px" />
    </div>
  );
}

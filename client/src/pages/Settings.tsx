import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Configure your event-driven pipeline settings
        </p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <SettingsIcon className="h-5 w-5" />
            <h2 className="text-lg font-medium">System Configuration</h2>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="messageTimeout">Message Timeout (ms)</Label>
              <Input
                id="messageTimeout"
                type="number"
                defaultValue="5000"
                data-testid="input-message-timeout"
              />
              <p className="text-xs text-muted-foreground">
                Maximum time to wait for event processing
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="retryAttempts">Retry Attempts</Label>
              <Input
                id="retryAttempts"
                type="number"
                defaultValue="3"
                data-testid="input-retry-attempts"
              />
              <p className="text-xs text-muted-foreground">
                Number of retry attempts for failed events
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logRetention">Log Retention (days)</Label>
              <Input
                id="logRetention"
                type="number"
                defaultValue="30"
                data-testid="input-log-retention"
              />
              <p className="text-xs text-muted-foreground">
                How long to keep event logs
              </p>
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline" data-testid="button-cancel">
            Cancel
          </Button>
          <Button data-testid="button-save">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

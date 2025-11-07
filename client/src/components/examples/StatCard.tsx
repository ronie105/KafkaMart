import { StatCard } from "../StatCard";
import { Package } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="p-8 grid grid-cols-2 gap-6">
      <StatCard
        label="Total Orders"
        value="1,234"
        trend={{ value: 12, direction: "up" }}
        icon={<Package className="h-6 w-6" />}
      />
      <StatCard
        label="Pending"
        value="42"
        trend={{ value: 5, direction: "down" }}
      />
    </div>
  );
}

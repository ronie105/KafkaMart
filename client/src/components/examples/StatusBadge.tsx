import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="p-8 space-y-4">
      <StatusBadge status="success" />
      <StatusBadge status="pending" />
      <StatusBadge status="error" />
      <StatusBadge status="warning" />
      <StatusBadge status="processing" />
    </div>
  );
}

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return { bg: "bg-success/10", text: "text-success", label: "Active" };
      case "pending":
        return { bg: "bg-warning/10", text: "text-warning", label: "Pending" };
      case "filled":
        return { bg: "bg-blue/10", text: "text-blue", label: "Filled" };
      case "cancelled":
        return { bg: "bg-danger/10", text: "text-danger", label: "Cancelled" };
      case "repaid":
        return { bg: "bg-success/10", text: "text-success", label: "Repaid" };
      case "liquidated":
        return { bg: "bg-danger/10", text: "text-danger", label: "Liquidated" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-600", label: status };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span 
      className={`px-2 py-1 text-xs font-medium ${config.bg} ${config.text} rounded-full`}
      data-testid={`badge-status-${status.toLowerCase()}`}
    >
      {config.label}
    </span>
  );
}


interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusStyles = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "status-badge bg-green-50 text-green-700 border border-green-200";
      case "pending":
        return "status-badge bg-yellow-50 text-yellow-700 border border-yellow-200";
      case "filled":
        return "status-badge bg-blue-50 text-blue-700 border border-blue-200";
      case "expired":
        return "status-badge bg-red-50 text-red-700 border border-red-200";
      default:
        return "status-badge bg-gray-50 text-gray-700 border border-gray-200";
    }
  };

  return (
    <span className={getStatusStyles(status)}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

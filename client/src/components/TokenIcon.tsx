interface TokenIconProps {
  token: string;
  size?: "sm" | "md" | "lg";
}

export function TokenIcon({ token, size = "md" }: TokenIconProps) {
  const sizeClasses = {
    sm: "w-6 h-6 text-xs",
    md: "w-8 h-8 text-xs", 
    lg: "w-10 h-10 text-sm"
  };

  const getTokenConfig = (token: string) => {
    switch (token.toLowerCase()) {
      case "btc":
        return { bg: "bg-orange-500", text: "B", name: "BTC" };
      case "usdt":
        return { bg: "bg-green-500", text: "T", name: "USDT" };
      default:
        return { bg: "bg-gray-500", text: token.charAt(0).toUpperCase(), name: token };
    }
  };

  const config = getTokenConfig(token);

  return (
    <div className={`${config.bg} rounded-full flex items-center justify-center ${sizeClasses[size]}`} data-testid={`icon-token-${token.toLowerCase()}`}>
      <span className="text-white font-bold">{config.text}</span>
    </div>
  );
}

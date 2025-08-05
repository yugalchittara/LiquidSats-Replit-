import { useState } from "react";

interface LTVSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function LTVSlider({ value, onChange, min = 50, max = 85 }: LTVSliderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseInt(e.target.value));
  };

  const getRiskLevel = (ltv: number) => {
    if (ltv <= 60) return { text: "SAFE", color: "text-success" };
    if (ltv <= 75) return { text: "MODERATE", color: "text-warning" };
    return { text: "RISKY", color: "text-danger" };
  };

  const risk = getRiskLevel(value);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          LTV Ratio: <span className="font-semibold" data-testid="text-ltv-value">{value}%</span>
          <span className="ml-1 text-gray-400">ⓘ</span>
        </label>
        <span className={`text-xs font-medium ${risk.color}`} data-testid="text-ltv-risk">
          {risk.text}
        </span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ltv-slider"
          data-testid="slider-ltv"
        />
        
        {/* Progress bar overlay */}
        <div 
          className="absolute top-0 h-2 bg-primary-orange rounded-lg pointer-events-none"
          style={{ width: `${((value - min) / (max - min)) * 100}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-500">
        <span data-testid="text-ltv-min">{min}% <span className="text-success">(SAFE)</span></span>
        <span data-testid="text-ltv-max">{max}% <span className="text-danger">(RISKY)</span></span>
      </div>
    </div>
  );
}

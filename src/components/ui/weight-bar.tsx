import React from 'react';
import { cn } from '@/lib/utils';

interface WeightSegment {
  label: string;
  percentage: number;
  color?: 'positive' | 'negative' | 'neutral';
}

interface WeightBarProps extends React.HTMLAttributes<HTMLDivElement> {
  segments: WeightSegment[];
  showLabels?: boolean;
  height?: 'sm' | 'md' | 'lg';
}

const heightClasses = {
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4'
};

const colorClasses = {
  positive: 'bg-positive',
  negative: 'bg-negative',
  neutral: 'bg-muted-foreground'
};

export function WeightBar({ 
  className, 
  segments, 
  showLabels = true, 
  height = 'md',
  ...props 
}: WeightBarProps) {
  return (
    <div className={cn("space-y-2", className)} {...props}>
      {/* Bar */}
      <div className={cn("flex rounded-md overflow-hidden bg-muted", heightClasses[height])}>
        {segments.map((segment, index) => (
          <div
            key={index}
            className={cn(
              "transition-all duration-300 hover:opacity-80",
              colorClasses[segment.color || 'neutral']
            )}
            style={{ width: `${segment.percentage}%` }}
            title={`${segment.label}: ${segment.percentage}%`}
          />
        ))}
      </div>

      {/* Labels */}
      {showLabels && (
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {segments.map((segment, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <div 
                className={cn("w-2 h-2 rounded-sm", colorClasses[segment.color || 'neutral'])}
              />
              <span className="font-medium text-foreground">{segment.label}</span>
              <span>({segment.percentage}%)</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
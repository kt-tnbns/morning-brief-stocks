import React from 'react';
import { cn } from '@/lib/utils';

interface SparklineProps extends React.HTMLAttributes<HTMLDivElement> {
  data?: number[];
  width?: number;
  height?: number;
  color?: 'positive' | 'negative' | 'neutral';
  showDots?: boolean;
}

export function Sparkline({ 
  className, 
  data = [45, 52, 48, 61, 55, 67, 63, 70, 58, 64],
  width = 80,
  height = 32,
  color = 'neutral',
  showDots = false,
  ...props 
}: SparklineProps) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  
  // Generate path from data
  const generatePath = (data: number[]) => {
    if (data.length < 2) return { path: '', points: [] };
    
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return { x, y };
    });
    
    const path = points.reduce((acc, point, index) => {
      if (index === 0) {
        return `M ${point.x} ${point.y}`;
      }
      return `${acc} L ${point.x} ${point.y}`;
    }, '');
    
    return { path, points };
  };

  const { path, points } = generatePath(data);

  const colorClasses = {
    positive: 'stroke-positive',
    negative: 'stroke-negative',
    neutral: 'stroke-muted-foreground'
  };

  const fillClasses = {
    positive: 'fill-positive',
    negative: 'fill-negative',
    neutral: 'fill-muted-foreground'
  };

  return (
    <div 
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {/* Gradient definition */}
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" className={`${fillClasses[color]}/20`} />
            <stop offset="100%" className={`${fillClasses[color]}/0`} />
          </linearGradient>
        </defs>

        {/* Area fill */}
        {path && (
          <path
            d={`${path} L ${width} ${height} L 0 ${height} Z`}
            fill={`url(#gradient-${color})`}
            className="opacity-30"
          />
        )}

        {/* Line */}
        {path && (
          <path
            d={path}
            fill="none"
            strokeWidth="2"
            className={cn(colorClasses[color], "transition-colors")}
          />
        )}

        {/* Dots */}
        {showDots && points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="2"
            className={cn(fillClasses[color], "opacity-70")}
          />
        ))}
      </svg>
    </div>
  );
}
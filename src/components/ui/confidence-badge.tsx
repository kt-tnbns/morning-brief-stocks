import React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const confidenceBadgeVariants = cva(
  "inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-md transition-smooth",
  {
    variants: {
      level: {
        high: "bg-positive/10 text-positive border border-positive/20",
        medium: "bg-yellow-500/10 text-yellow-600 border border-yellow-500/20 dark:text-yellow-400",
        low: "bg-muted text-muted-foreground border border-border"
      }
    },
    defaultVariants: {
      level: "medium"
    }
  }
);

interface ConfidenceBadgeProps 
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof confidenceBadgeVariants> {
  level: 'high' | 'medium' | 'low';
}

export function ConfidenceBadge({ 
  className, 
  level, 
  ...props 
}: ConfidenceBadgeProps) {
  const labels = {
    high: 'High',
    medium: 'Med',
    low: 'Low'
  };

  return (
    <span 
      className={cn(confidenceBadgeVariants({ level, className }))}
      {...props}
    >
      {labels[level]} Confidence
    </span>
  );
}
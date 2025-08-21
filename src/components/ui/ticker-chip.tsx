import React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const tickerChipVariants = cva(
  "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-xl transition-smooth border",
  {
    variants: {
      variant: {
        default: "bg-muted/50 text-muted-foreground border-transparent",
        positive: "bg-gradient-to-r from-positive/20 to-positive/10 text-positive border-positive/30 shadow-sm",
        negative: "bg-gradient-to-r from-negative/20 to-negative/10 text-negative border-negative/30 shadow-sm",
        neutral: "bg-card/50 text-foreground border-border/50 backdrop-blur-sm"
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "px-2.5 py-1.5 text-xs",
        lg: "px-3 py-2 text-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md"
    }
  }
);

const statusDotVariants = cva(
  "w-2 h-2 rounded-full",
  {
    variants: {
      status: {
        positive: "bg-positive",
        negative: "bg-negative",
        neutral: "bg-neutral"
      }
    },
    defaultVariants: {
      status: "neutral"
    }
  }
);

interface TickerChipProps 
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tickerChipVariants> {
  ticker: string;
  company?: string;
  status?: 'positive' | 'negative' | 'neutral';
  showStatus?: boolean;
}

export function TickerChip({ 
  className, 
  variant, 
  size, 
  ticker, 
  company, 
  status = 'neutral',
  showStatus = true,
  ...props 
}: TickerChipProps) {
  return (
    <div 
      className={cn(tickerChipVariants({ variant, size, className }))}
      title={company ? `${ticker} - ${company}` : ticker}
      {...props}
    >
      {showStatus && (
        <div className={cn(statusDotVariants({ status }))} />
      )}
      <span className="font-mono font-semibold">{ticker}</span>
    </div>
  );
}
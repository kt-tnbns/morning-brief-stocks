import React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { ExternalLink } from 'lucide-react';

const sourcePillVariants = cva(
  "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth cursor-pointer border border-transparent hover:border-border",
  {
    variants: {
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-1 text-xs",
        lg: "px-3 py-1.5 text-sm"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
);

interface SourcePillProps 
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof sourcePillVariants> {
  source: string;
  url?: string;
  showIcon?: boolean;
}

export function SourcePill({ 
  className, 
  size, 
  source, 
  url, 
  showIcon = true,
  ...props 
}: SourcePillProps) {
  const Component = url ? 'a' : 'span';
  
  return (
    <Component
      className={cn(sourcePillVariants({ size, className }))}
      href={url}
      target={url ? "_blank" : undefined}
      rel={url ? "noopener noreferrer" : undefined}
      {...props}
    >
      <div className="w-3 h-3 rounded-sm bg-muted-foreground/20 flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-sm bg-muted-foreground/60" />
      </div>
      <span className="font-medium">{source}</span>
      {showIcon && url && (
        <ExternalLink className="w-3 h-3" />
      )}
    </Component>
  );
}
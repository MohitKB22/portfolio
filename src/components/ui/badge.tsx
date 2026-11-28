import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva('inline-flex items-center gap-1.5 rounded-md border font-medium', {
  variants: {
    variant: {
      default: 'border-line bg-[var(--panel-2)] text-muted',
      brand: 'border-brand/35 bg-brand/12 text-violet',
      cyan: 'border-brand-accent/30 bg-brand-accent/10 text-brand-accent',
      violet: 'border-brand/35 bg-brand/12 text-violet',
      teal: 'border-teal/30 bg-teal/10 text-teal',
      amber: 'border-amber/30 bg-amber/10 text-amber',
      success: 'border-teal/30 bg-teal/10 text-teal',
      outline: 'border-line-strong bg-transparent text-muted',
    },
    size: {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-xs',
      lg: 'px-3 py-1.5 text-[0.8125rem]',
    },
  },
  defaultVariants: { variant: 'default', size: 'sm' },
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}

export { badgeVariants };

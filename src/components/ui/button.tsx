import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/*
 * Primary fills are ice (#BFE0FF) with night text: 13.9:1. Ice is the one
 * colour for "do this"; amber is reserved for actions waiting on a person.
 */
const buttonVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-brand text-night shadow-[inset_0_1px_0_rgb(255_255_255/45%)] hover:bg-[#d6ebff] active:translate-y-px',
        secondary:
          'border border-line-strong bg-night/40 text-ink hover:border-brand/50 hover:bg-[var(--panel-2)]',
        outline:
          'border border-brand/40 bg-transparent text-ice hover:border-brand hover:bg-brand/10',
        ghost: 'text-muted hover:bg-[var(--panel-2)] hover:text-ink',
        link: 'h-auto p-0 text-brand-accent underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 px-3.5 text-[0.8125rem]',
        md: 'h-11 px-5',
        lg: 'h-12 px-6 text-[0.9375rem]',
        icon: 'size-10',
      },
    },
    // A text link should not inherit a button's height and padding.
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : 'button';
    return (
      <Component
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/*
 * Primary fills use brand-deep (#7C3AED): white text on it is 5.7:1, where
 * white on the lighter #8B5CF6 would be 4.2:1 and fail WCAG AA.
 */
const buttonVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[0.625rem] text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-deep text-white shadow-[inset_0_1px_0_rgb(255_255_255/14%)] hover:bg-[#6d28d9] active:translate-y-px',
        secondary:
          'border border-line-strong bg-surface text-ink hover:border-brand/55 hover:bg-card',
        outline:
          'border border-brand/45 bg-transparent text-violet hover:border-brand hover:bg-brand/10',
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

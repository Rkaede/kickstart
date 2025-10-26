import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '~/utils';

const buttonVariants = cva('btn', {
  variants: {
    variant: {
      solid: '',
      ghost: 'btn-ghost',
      outline: 'btn-outline',
      glass: 'btn-glass',
    },
    color: {
      default: '',
      neutral: 'btn-neutral',
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      accent: 'btn-accent',
      info: 'btn-info',
      success: 'btn-success',
      warning: 'btn-warning',
      error: 'btn-error',
    },
    size: {
      xs: 'btn-xs',
      sm: 'btn-sm',
      md: 'btn-md',
      lg: 'btn-lg',
    },
    shape: {
      default: '',
      circle: 'btn-circle',
      square: 'btn-square',
    },
    block: {
      true: 'btn-block',
    },
    wide: {
      true: 'btn-wide',
    },
    active: {
      true: 'btn-active',
    },
    disabled: {
      true: 'btn-disabled',
    },
  },
  defaultVariants: {
    variant: 'solid',
    color: 'default',
    size: 'md',
    shape: 'default',
  },
});

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'disabled'>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, color, size, shape, block, wide, active, disabled, ...props },
    ref,
  ) => (
    <button
      className={cn(
        buttonVariants({
          variant,
          color,
          size,
          shape,
          block,
          wide,
          active,
          disabled,
        }),
        className,
      )}
      disabled={disabled ?? undefined}
      ref={ref}
      {...props}
    />
  ),
);
Button.displayName = 'Button';

export { Button, buttonVariants, type ButtonProps };

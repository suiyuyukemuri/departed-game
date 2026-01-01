'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

type ButtonVariant = 'primary' | 'blue' | 'red' | 'green' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-comic-yellow text-comic-black hover:bg-yellow-400',
  blue: 'bg-justice-blue text-white hover:bg-blue-600',
  red: 'bg-hero-red text-white hover:bg-red-600',
  green: 'bg-green-500 text-white hover:bg-green-600',
  outline: 'bg-white text-comic-black border-comic-black hover:bg-gray-100',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-xl px-6 py-3',
  lg: 'text-2xl px-8 py-4',
  xl: 'text-3xl px-10 py-5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'lg', fullWidth = false, className = '', disabled, children, ...props }, ref) => {
    const baseStyles = `
      font-heading font-black rounded-lg
      border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
      transition-all duration-100
      active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
      disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0 disabled:active:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
    `;

    return (
      <button
        ref={ref}
        className={`
          ${baseStyles}
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

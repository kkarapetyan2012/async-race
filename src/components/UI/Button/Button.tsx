import type { ButtonHTMLAttributes, ReactNode } from 'react';

import './Button.css';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

function Button({
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  ...props
}: ButtonProps) {
  return (
    <button className={`button button--${variant} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

export default Button;

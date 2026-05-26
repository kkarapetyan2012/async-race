import type { InputHTMLAttributes } from 'react';

import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'text' | 'color';
}

function Input({ variant = 'text', className = '', ...props }: InputProps) {
  return <input className={`input input--${variant} ${className}`} {...props} />;
}

export default Input;

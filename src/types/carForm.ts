import type { FormEvent } from 'react';

export interface CarFormProps {
  name: string;
  color: string;
  buttonText: string;
  placeholder: string;
  isDisabled?: boolean;
  maxLength: number;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onNameChange: (value: string) => void;
  onColorChange: (value: string) => void;
}

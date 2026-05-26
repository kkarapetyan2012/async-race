import { Button, Input } from '@/components/UI';

import type { CarFormProps } from '@/types';

function CarForm({
  name,
  color,
  buttonText,
  placeholder,
  isDisabled = false,
  maxLength,
  onSubmit,
  onNameChange,
  onColorChange,
}: CarFormProps) {
  return (
    <form className="garage-form" onSubmit={onSubmit}>
      <Input
        value={name}
        maxLength={maxLength}
        placeholder={placeholder}
        disabled={isDisabled}
        onChange={(event) => onNameChange(event.target.value)}
      />

      <Input
        variant="color"
        type="color"
        value={color}
        disabled={isDisabled}
        onChange={(event) => onColorChange(event.target.value)}
      />

      <Button type="submit" disabled={isDisabled}>
        {buttonText}
      </Button>
    </form>
  );
}

export default CarForm;

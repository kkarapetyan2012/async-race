interface EmptyMessageProps {
  isVisible: boolean;
  text: string;
  className?: string;
}

function EmptyMessage({ isVisible, text, className = '' }: EmptyMessageProps) {
  if (!isVisible) {
    return null;
  }

  return <p className={className}>{text}</p>;
}

export default EmptyMessage;

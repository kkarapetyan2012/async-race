interface ErrorMessageProps {
  error: string | null;
  isVisible: boolean;
}

function ErrorMessage({ error, isVisible }: ErrorMessageProps) {
  if (!error || !isVisible) {
    return null;
  }

  return <p>{error}</p>;
}

export default ErrorMessage;

interface LoadingMessageProps {
  isLoading: boolean;
  text: string;
}

function LoadingMessage({ isLoading, text }: LoadingMessageProps) {
  if (!isLoading) {
    return null;
  }

  return <p>{text}</p>;
}

export default LoadingMessage;

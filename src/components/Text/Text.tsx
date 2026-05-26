import type { ElementType } from 'react';

interface TextProps {
  text: string;
  as?: ElementType;
  className?: string;
}

function Text({ text, as: Tag = 'p', className }: TextProps) {
  return <Tag className={className}>{text}</Tag>;
}

export default Text;

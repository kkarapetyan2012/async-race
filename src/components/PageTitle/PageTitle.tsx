import type { ElementType } from 'react';

interface PageTitleProps {
  text: string;
  count?: number;
  as?: ElementType;
  className?: string;
}

function PageTitle({ text, count, as: Tag = 'h1', className = 'page-title' }: PageTitleProps) {
  return (
    <Tag className={className}>
      {text}
      {typeof count === 'number' && ` (${count})`}
    </Tag>
  );
}

export default PageTitle;

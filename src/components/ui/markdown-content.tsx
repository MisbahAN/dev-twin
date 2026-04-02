"use client";

import ReactMarkdown from "react-markdown";
import remarkEmoji from "remark-emoji";

interface Props {
  content: string;
  className?: string;
}

export function MarkdownContent({ content, className = "" }: Props): React.JSX.Element {
  return (
    <div
      className={`prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0 prose-headings:my-2 prose-code:rounded prose-code:bg-gray-100 prose-code:px-1 prose-code:text-gray-800 prose-code:before:content-none prose-code:after:content-none ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkEmoji]}>{content}</ReactMarkdown>
    </div>
  );
}

import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-10 font-display text-xl text-ink sm:text-2xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 font-display text-lg text-ink sm:text-xl">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 leading-relaxed text-ink-soft">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-ink">{children}</strong>
  ),
  em: ({ children }) => <em className="text-ink">{children}</em>,
  blockquote: ({ children }) => (
    <blockquote className="mt-4 border-l-2 border-gold pl-4 text-ink">
      {children}
    </blockquote>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink-soft">
      {children}
    </ol>
  ),
  hr: () => <hr className="my-10 border-line" />,
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-moss underline underline-offset-2 hover:text-moss-deep"
    >
      {children}
    </a>
  ),
};

export default function MarkdownBody({ body }: { body: string }) {
  return (
    <div className="text-base">
      <ReactMarkdown components={components}>{body}</ReactMarkdown>
    </div>
  );
}

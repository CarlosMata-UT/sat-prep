import ReactMarkdown, { type Components } from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import remarkMath from 'remark-math';

// Sanitize first, then let KaTeX turn the marked math into HTML. KaTeX output is
// trusted because its `trust` option is off by default.
const schema: typeof defaultSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [['className', /^language-./, 'math-inline', 'math-display']],
  },
};

// Answer choices sit inside a <label>, where a paragraph is not allowed.
const inlineComponents: Components = {
  p({ children })
  {
    return <>{children}</>;
  },
};

export function Markdown({ text, inline = false }: { text: string; inline?: boolean })
{
  return (
    <ReactMarkdown
      remarkPlugins={[remarkMath]}
      rehypePlugins={[[rehypeSanitize, schema], rehypeKatex]}
      components={inline ? inlineComponents : undefined}
    >
      {text}
    </ReactMarkdown>
  );
}

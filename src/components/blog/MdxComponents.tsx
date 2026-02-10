import Link from "next/link";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="mt-10 text-3xl font-semibold leading-tight text-slate-900" {...props} />,
  h3: (props) => <h3 className="mt-8 text-2xl font-semibold text-slate-900" {...props} />,
  p: (props) => <p className="mt-4 text-base leading-8 text-slate-700" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-8 text-slate-700" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-8 text-slate-700" {...props} />,
  strong: (props) => <strong className="font-semibold text-slate-900" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-6 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-slate-700" {...props} />
  ),
  a: ({ href = "#", children, ...props }) => (
    <Link href={href} className="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4" {...props}>
      {children}
    </Link>
  ),
};

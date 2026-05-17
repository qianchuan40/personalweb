import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1 className="text-3xl font-bold tracking-tight mt-12 mb-4 first:mt-0" {...props} />
    ),
    h2: ({ className, ...props }) => (
      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3" {...props} />
    ),
    h3: ({ className, ...props }) => (
      <h3 className="text-xl font-semibold mt-8 mb-2" {...props} />
    ),
    p: ({ className, ...props }) => (
      <p className="leading-relaxed mb-4 text-foreground/85" {...props} />
    ),
    a: ({ className, ...props }) => (
      <a className="text-accent hover:underline" {...props} />
    ),
    ...components,
  };
}

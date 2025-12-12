import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, HTMLMotionProps } from 'framer-motion';
import rehypeHighlight from 'rehype-highlight';
import type { Components } from 'react-markdown';
import 'highlight.js/styles/github-dark.css';

// Types definitions
interface MarkdownRendererProps {
  content: string;
}

// Updated interfaces with proper motion props
interface CustomImageMotionProps extends HTMLMotionProps<"img"> {
  src?: string;
  alt?: string;
}

interface CustomHeadingMotionProps extends HTMLMotionProps<"h1" | "h2" | "h3"> {
  level?: number;
}

interface CustomCodeMotionProps extends HTMLMotionProps<"code"> {
  inline?: boolean;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const components: Partial<Components> = {
    h1: ({ children, ...props }: React.HTMLProps<HTMLHeadingElement>) => (
      <motion.h1
        className="mt-6 mb-4 text-3xl font-bold border-b border-gray-200 pb-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.h1>
    ),
    h2: ({ children, ...props }: React.HTMLProps<HTMLHeadingElement>) => (
      <motion.h2
        className="mt-5 mb-4 text-2xl font-semibold border-b border-gray-200 pb-2"
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {children}
      </motion.h2>
    ),
    h3: ({ children, ...props }: React.HTMLProps<HTMLHeadingElement>) => (
      <motion.h3
        className="mt-4 mb-3 text-xl font-semibold"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {children}
      </motion.h3>
    ),
    p: ({ children }) => (
      <p className="mb-4 text-gray-800">
        {children}
      </p>
    ),
    code: (({ children, inline }: { children: React.ReactNode; inline?: boolean }) => (
      <motion.code
        className={`${inline ? 'bg-gray-100 rounded px-1 py-0.5' : 'block bg-gray-800 text-white p-4 rounded-lg overflow-x-auto'}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.code>
    )) as any,
    pre: ({ children }) => (
      <pre className="mb-4 overflow-x-auto">
        {children}
      </pre>
    ),
    img: ({ src, alt }: { src?: string; alt?: string }) => (
      <motion.img
        className="max-w-full h-auto rounded-lg shadow-lg my-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        loading="lazy"
        src={src}
        alt={alt || ''}
      />
    ),
    blockquote: ({ children }) => (
      <motion.blockquote
        className="border-l-4 border-gray-300 pl-4 my-4 italic text-gray-600"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.blockquote>
    ),
    a: ({ children, href }) => (
      <a
        className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-2 ml-4">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 ml-4">
        {children}
      </ol>
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full border border-gray-300 rounded-lg">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-gray-50">
        {children}
      </thead>
    ),
    th: ({ children }) => (
      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-300">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-b border-gray-300">
        {children}
      </td>
    ),
    strong: ({ children }) => (
      <strong className="font-bold">
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em className="italic">
        {children}
      </em>
    ),
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto px-4 py-8 font-sans text-gray-900 bg-white rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ReactMarkdown
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </motion.div>
  );
};

export default MarkdownRenderer;
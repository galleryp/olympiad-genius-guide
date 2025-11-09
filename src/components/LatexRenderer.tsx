import React, { useEffect } from 'react';
import 'katex/dist/katex.min.css';
import katex from 'katex';

interface LatexRendererProps {
  content: string;
  className?: string;
}

const LatexRenderer: React.FC<LatexRendererProps> = ({ content, className = '' }) => {
  const renderLatex = (text: string): string => {
    // Replace display math ($$...$$)
    let result = text.replace(/\$\$(.*?)\$\$/gs, (match, math) => {
      try {
        return `<div class="katex-display">${katex.renderToString(math, { displayMode: true, throwOnError: false })}</div>`;
      } catch (e) {
        return match;
      }
    });

    // Replace inline math ($...$)
    result = result.replace(/\$(.*?)\$/g, (match, math) => {
      try {
        return katex.renderToString(math, { displayMode: false, throwOnError: false });
      } catch (e) {
        return match;
      }
    });

    return result;
  };

  const renderedContent = renderLatex(content);

  return (
    <div 
      className={`prose prose-sm max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedContent }}
    />
  );
};

export default LatexRenderer;

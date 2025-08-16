
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ChatMessage, MessageAuthor } from '../types';

interface ChatMessageProps {
  message: ChatMessage;
}

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const ModelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isUserModel = message.author === MessageAuthor.MODEL;

  const containerClasses = isUserModel ? "justify-start" : "justify-end";
  const bubbleClasses = isUserModel ? "bg-slate-800" : "bg-indigo-600";
  const icon = isUserModel ? <ModelIcon /> : <UserIcon />;
  const contentOrder = isUserModel ? "" : "order-first";

  return (
    <div className={`flex items-start gap-3 ${containerClasses}`}>
      {isUserModel && <div className="flex-shrink-0">{icon}</div>}
      <div className={`rounded-lg p-3 max-w-2xl ${bubbleClasses}`}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
            h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mb-3 border-b border-slate-600 pb-2" {...props} />,
            h2: ({ node, ...props }) => <h2 className="text-xl font-bold mb-3 border-b border-slate-600 pb-2" {...props} />,
            h3: ({ node, ...props }) => <h3 className="text-lg font-bold mb-2" {...props} />,
            ul: ({ node, ...props }) => <ul className="list-disc list-inside space-y-1 mb-2 pl-4" {...props} />,
            ol: ({ node, ...props }) => <ol className="list-decimal list-inside space-y-1 mb-2 pl-4" {...props} />,
            li: ({ node, ...props }) => <li className="mb-1" {...props} />,
            code: ({ node, className, children, ...props }) => {
              const match = /language-(\w+)/.exec(className || '');
              return match ? (
                <pre className="bg-slate-900/70 p-3 rounded-md my-2 overflow-x-auto">
                  <div className="text-xs text-slate-400 mb-2 capitalize">{match[1]}</div>
                  <code className="font-mono text-sm text-emerald-300" {...props}>{children}</code>
                </pre>
              ) : (
                <code className="bg-slate-700 text-rose-300 rounded-sm px-1 py-0.5 text-sm font-mono" {...props}>{children}</code>
              );
            },
            table: ({ node, ...props }) => <table className="table-auto w-full my-2 border-collapse border border-slate-600" {...props} />,
            thead: ({ node, ...props }) => <thead className="bg-slate-700" {...props} />,
            th: ({ node, ...props }) => <th className="border border-slate-600 px-4 py-2 text-left" {...props} />,
            td: ({ node, ...props }) => <td className="border border-slate-600 px-4 py-2" {...props} />,
            blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-slate-500 pl-4 italic text-slate-400 my-2" {...props} />,
          }}
          className="prose prose-invert prose-sm max-w-none"
        >
          {message.content}
        </ReactMarkdown>
      </div>
      {!isUserModel && <div className="flex-shrink-0">{icon}</div>}
    </div>
  );
};

export default ChatMessageComponent;

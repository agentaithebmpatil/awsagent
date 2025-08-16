
import React from 'react';

const PROMPTS = [
    "How do I create a VPC in AWS?",
    "Compare AWS S3 and Azure Blob Storage.",
    "What is Infrastructure as Code (IaC)?",
    "Explain the difference between a container and a virtual machine."
];

interface ExamplePromptsProps {
    onPromptClick: (prompt: string) => void;
    isLoading: boolean;
}

const ExamplePrompts: React.FC<ExamplePromptsProps> = ({ onPromptClick, isLoading }) => {
    // Hide the component if there's an ongoing message stream to avoid clutter
    if (isLoading && document.querySelector('.prose')) { // A rough check if model is mid-stream
        const messages = document.querySelectorAll('.prose');
        const lastMessage = messages[messages.length - 1];
        if (lastMessage && lastMessage.textContent && lastMessage.textContent.length > 0) {
            return null;
        }
    }


    return (
        <div className="mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {PROMPTS.map((prompt) => (
                    <button
                        key={prompt}
                        onClick={() => onPromptClick(prompt)}
                        disabled={isLoading}
                        className="text-left p-3 bg-slate-800 border border-slate-700 rounded-lg text-sm hover:bg-slate-700/70 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <p className="font-semibold text-slate-300">{prompt}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ExamplePrompts;

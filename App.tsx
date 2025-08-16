
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatMessage, MessageAuthor } from './types';
import { SYSTEM_INSTRUCTION } from './constants';
import Header from './components/Header';
import ChatMessageComponent from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import LoadingDots from './components/LoadingDots';
import ExamplePrompts from './components/ExamplePrompts';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const newChat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
      setChat(newChat);
      setMessages([
        {
          id: crypto.randomUUID(),
          author: MessageAuthor.MODEL,
          content: "Hello! I'm your AI Cloud & DevOps Learning Assistant. How can I help you today with AWS, GCP, Azure, or DevOps concepts?",
        },
      ]);
    } catch (e: unknown) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to initialize AI Assistant: ${errorMessage}. Please check your setup and API key.`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!chat || isLoading || !text.trim()) return;

    const userMessage: ChatMessage = { id: crypto.randomUUID(), author: MessageAuthor.USER, content: text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const stream = await chat.sendMessageStream({ message: text });
      
      const modelMessageId = crypto.randomUUID();
      // Add a placeholder for the streaming response
      setMessages(prev => [...prev, { id: modelMessageId, author: MessageAuthor.MODEL, content: "" }]);
      
      let accumulatedText = "";
      for await (const chunk of stream) {
        accumulatedText += chunk.text;
        setMessages(prev => prev.map(msg => 
            msg.id === modelMessageId 
                ? { ...msg, content: accumulatedText } 
                : msg
        ));
      }

    } catch (e: unknown) {
      console.error(e);
      const errorText = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`An error occurred: ${errorText}`);
      const errorMessage: ChatMessage = { 
        id: crypto.randomUUID(), 
        author: MessageAuthor.MODEL, 
        content: `Sorry, I encountered an error. Please check the console for details or try again. \n\n**Error:** ${errorText}` 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-gray-200 font-sans">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg) => (
          <ChatMessageComponent key={msg.id} message={msg} />
        ))}
        {isLoading && (
            <div className="flex justify-start">
                 <div className="bg-slate-800 rounded-lg p-3 max-w-2xl flex items-center space-x-2">
                    <LoadingDots />
                 </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </main>
      {error && (
        <div className="px-4 pb-2 text-red-400 text-sm text-center">
          <p>{error}</p>
        </div>
      )}
      <div className="p-4 md:p-6 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700">
        <ExamplePrompts onPromptClick={handleSendMessage} isLoading={isLoading} />
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default App;

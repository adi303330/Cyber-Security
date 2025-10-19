import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from '@google/genai';
import { marked } from 'marked';
import { MENTOR_SYSTEM_INSTRUCTION } from '../data/prompts';
import { ChatMessage } from '../types';
import { SparklesIcon } from './icons/Icons';

// Simple loading spinner component
const LoadingSpinner: React.FC = () => (
    <div className="flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-cyber-secondary animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 rounded-full bg-cyber-secondary animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 rounded-full bg-cyber-secondary animate-pulse"></div>
    </div>
);

interface AIMentorViewProps {
  initialPrompt?: string | null;
  setInitialPrompt?: (prompt: string | null) => void;
}

// FIX: Changed default prop for setInitialPrompt to match function signature.
const AIMentorView: React.FC<AIMentorViewProps> = ({ initialPrompt = null, setInitialPrompt = (_prompt) => {} }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: 'model',
            content: "Hello! I'm your AI Mentor. I have your entire 4-month cybersecurity plan. How can I help you get started today? Ask me anything about the plan, from tools and concepts to project ideas."
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    useEffect(() => {
        const sendInitialPrompt = async (prompt: string) => {
            if (!prompt.trim() || isLoading) return;
    
            const userMessage: ChatMessage = { role: 'user', content: prompt };
            setMessages(prev => [...prev, userMessage]);
            setIsLoading(true);
    
            try {
                if (!chatRef.current) {
                    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                    chatRef.current = ai.chats.create({
                        model: 'gemini-2.5-flash',
                        config: {
                            systemInstruction: MENTOR_SYSTEM_INSTRUCTION,
                        },
                    });
                }
                
                const response: GenerateContentResponse = await chatRef.current.sendMessage({ message: prompt });
                const text = response.text;
                
                const modelMessage: ChatMessage = { role: 'model', content: text };
                setMessages(prev => [...prev, modelMessage]);
    
            } catch (error) {
                console.error("Error calling Gemini API:", error);
                const errorMessage: ChatMessage = { role: 'model', content: "Sorry, I'm having trouble connecting right now. Please try again later." };
                setMessages(prev => [...prev, errorMessage]);
            } finally {
                setIsLoading(false);
                setInitialPrompt(null);
            }
        };

        if (initialPrompt && !isLoading) {
            sendInitialPrompt(initialPrompt);
        }
    }, [initialPrompt, isLoading, setInitialPrompt]);
    
    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input;
        setInput('');
        setIsLoading(true);

        try {
            if (!chatRef.current) {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                chatRef.current = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: MENTOR_SYSTEM_INSTRUCTION,
                    },
                });
            }
            
            const response: GenerateContentResponse = await chatRef.current.sendMessage({ message: currentInput });
            const text = response.text;
            
            const modelMessage: ChatMessage = { role: 'model', content: text };
            setMessages(prev => [...prev, modelMessage]);

        } catch (error) {
            console.error("Error calling Gemini API:", error);
            const errorMessage: ChatMessage = { role: 'model', content: "Sorry, I'm having trouble connecting right now. Please try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const renderMessageContent = (content: string) => {
        const html = marked.parse(content);
        return <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: html as string }} />;
    };

    return (
        <div className="bg-cyber-surface/50 border border-cyber-border rounded-lg shadow-lg flex flex-col h-[calc(100vh-10rem)] max-h-[800px]">
            <div className="p-4 border-b border-cyber-border flex-shrink-0">
                <h1 className="text-xl font-bold text-cyber-primary flex items-center text-glow">
                    <SparklesIcon className="mr-2 h-5 w-5" />
                    AI Mentor
                </h1>
            </div>
            
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                       {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-cyber-border flex items-center justify-center text-cyber-primary font-bold text-xs flex-shrink-0">AI</div>}
                        <div className={`max-w-md p-3 rounded-lg border ${msg.role === 'user' ? 'bg-cyber-primary/10 border-cyber-primary/30 text-cyber-text' : 'bg-cyber-bg border-cyber-border'}`}>
                           {renderMessageContent(msg.content)}
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-end gap-2 justify-start">
                        <div className="w-8 h-8 rounded-full bg-cyber-border flex items-center justify-center text-cyber-primary font-bold text-xs flex-shrink-0">AI</div>
                        <div className="max-w-md p-3 rounded-lg border bg-cyber-bg border-cyber-border">
                           <LoadingSpinner />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-cyber-border bg-cyber-surface/50 rounded-b-lg flex-shrink-0">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="> Ask a question..."
                        aria-label="Chat message input"
                        className="flex-1 p-3 rounded-md bg-cyber-bg border border-cyber-border focus:outline-none focus:ring-2 focus:ring-cyber-primary text-cyber-text placeholder:text-cyber-text-dim"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        aria-label="Send message"
                        className="bg-cyber-primary text-cyber-bg font-bold p-3 rounded-md hover:shadow-glow-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AIMentorView;
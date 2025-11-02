
import React, { useState, useRef, useEffect } from 'react';
import { CanvasItem, AIMessage } from '../types';
import { SparklesIcon, XMarkIcon, PaperAirplaneIcon } from './Icons';
import { brainstormIdeas, generateImageWithPrompt, summarizeBoard } from '../services/geminiService';

interface AIAssistantProps {
    isOpen: boolean;
    onClose: () => void;
    boardItems: CanvasItem[];
    onImageGenerated: (url: string, prompt: string) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose, boardItems, onImageGenerated }) => {
    const [messages, setMessages] = useState<AIMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: AIMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Rudimentary command detection
            if (input.toLowerCase().startsWith('/image')) {
                const prompt = input.substring(7).trim();
                const imageUrl = await generateImageWithPrompt(prompt);
                const modelMessage: AIMessage = { 
                    role: 'model', 
                    content: imageUrl ? `Here is the image for "${prompt}":` : 'Sorry, I could not generate an image.',
                    image: imageUrl ?? undefined
                };
                setMessages(prev => [...prev, modelMessage]);
                if (imageUrl) {
                    onImageGenerated(imageUrl, prompt);
                }
            } else if (input.toLowerCase().startsWith('/summarize')) {
                 const summary = await summarizeBoard(boardItems);
                 const modelMessage: AIMessage = { role: 'model', content: summary };
                 setMessages(prev => [...prev, modelMessage]);
            } else {
                // Default to brainstorming
                const ideas: any = await brainstormIdeas(input);
                let formattedResponse = `Here are some ideas for "${input}":\n\n`;
                if(ideas.creativeDirections) {
                    ideas.creativeDirections.forEach((dir: any) => {
                        formattedResponse += `**${dir.title}**\n${dir.description}\n*Image Ideas:*\n- ${dir.imageIdeas.join('\n- ')}\n\n`;
                    });
                } else {
                    formattedResponse = "I couldn't generate ideas for that topic. Please try something else."
                }

                const modelMessage: AIMessage = { role: 'model', content: formattedResponse };
                setMessages(prev => [...prev, modelMessage]);
            }
        } catch (error) {
            const errorMessage: AIMessage = { role: 'model', content: 'An error occurred. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className={`fixed top-0 right-0 h-full bg-white/70 backdrop-blur-2xl shadow-2xl z-20 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} w-full md:w-96`}>
            <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200/50">
                    <div className="flex items-center gap-2">
                        <SparklesIcon className="w-6 h-6 text-blue-500" />
                        <h2 className="text-xl font-bold text-gray-800">AI Assistant</h2>
                    </div>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200/50">
                        <XMarkIcon className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-grow p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs md:max-w-sm px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-800'}`}>
                                    <p className="whitespace-pre-wrap">{msg.content}</p>
                                    {msg.image && <img src={msg.image} alt="Generated" className="mt-2 rounded-lg" />}
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex justify-start">
                                <div className="px-4 py-2 rounded-2xl bg-gray-100 text-gray-800">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200/50">
                     <p className="text-xs text-gray-500 mb-2">Try: `My next vacation` or `/image a futuristic city` or `/summarize`</p>
                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask for ideas..."
                            className="flex-grow px-4 py-2 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={isLoading}
                        />
                        <button type="submit" className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 disabled:bg-gray-300 transition-colors" disabled={isLoading || !input.trim()}>
                            <PaperAirplaneIcon className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;

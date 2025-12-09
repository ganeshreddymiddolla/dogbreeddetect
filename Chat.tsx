
import React, { useState, useRef, useEffect } from 'react';
import type { Chat as GeminiChat } from '@google/genai';
import { SendIcon, UserIcon, BotIcon } from './icons.tsx';

interface ChatProps {
  chatInstance: GeminiChat;
  breedName: string;
}

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export function Chat({ chatInstance, breedName }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([
      { sender: 'bot', text: `I'm ready to answer your questions about the ${breedName}!` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await chatInstance.sendMessageStream({ message: input });
      let botResponse = '';
      setMessages(prev => [...prev, { sender: 'bot', text: '' }]);

      for await (const chunk of stream) {
        botResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = botResponse;
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I seem to be having a moment. Please try asking again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col h-[60vh] max-h-[700px] bg-white rounded-2xl border border-gray-200 shadow-xl shadow-indigo-100">
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-4 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'bot' && <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center flex-shrink-0"><BotIcon className="w-6 h-6" /></div>}
            <div className={`max-w-lg p-4 rounded-2xl ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-br-lg' : 'bg-gray-100 text-gray-800 rounded-bl-lg'}`}>
              <p className="text-base whitespace-pre-wrap">{msg.text}</p>
            </div>
             {msg.sender === 'user' && <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center flex-shrink-0"><UserIcon className="w-6 h-6" /></div>}
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.sender === 'user' && (
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center flex-shrink-0"><BotIcon className="w-6 h-6" /></div>
            <div className="max-w-lg p-4 rounded-2xl bg-gray-100 text-gray-800">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-pulse"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-gray-200 bg-white/50 backdrop-blur-sm rounded-b-2xl">
        <form onSubmit={handleSend} className="flex items-center gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about diet, temperament, etc..."
            className="flex-1 px-4 py-3 border-gray-200 bg-gray-50 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-12 h-12 flex items-center justify-center bg-indigo-600 text-white rounded-full disabled:bg-gray-400 hover:bg-indigo-700 transition-all transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-indigo-300"
            aria-label="Send message"
          >
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
}

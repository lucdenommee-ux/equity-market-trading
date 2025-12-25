'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Plus, Minus, Zap } from 'lucide-react';

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  action?: 'plus' | 'minus';
  timestamp: Date;
}

const mockUsernames = [
  'QuantumTrader',
  'BullWhale',
  'BearHunter',
  'DiamondHands',
  'PaperTrader',
  'MoonLambo',
  'CryptoKing',
  'StockGuru'
];

export default function ChatPanel({
  onPointsChange
}: {
  onPointsChange: (delta: number) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const interval = setInterval(() => {
      const username = mockUsernames[Math.floor(Math.random() * mockUsernames.length)];
      const actions = ['+', '-', null, null, null];
      const action = actions[Math.floor(Math.random() * actions.length)] as '+' | '-' | null;

      const mockMessages = [
        'This is insane! 🚀',
        'TO THE MOON!',
        'Buy the dip!',
        'HODL strong',
        'Market is wild today',
        'Love this stream!',
        'Best trader alive',
        'Show us your portfolio'
      ];

      const newMessage: ChatMessage = {
        id: Math.random().toString(),
        username,
        message: action || mockMessages[Math.floor(Math.random() * mockMessages.length)],
        action: action ? (action === '+' ? 'plus' : 'minus') : undefined,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, newMessage]);

      if (action === '+') {
        onPointsChange(100);
      } else if (action === '-') {
        onPointsChange(-100);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [onPointsChange]);

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const action = inputMessage === '+' ? 'plus' : inputMessage === '-' ? 'minus' : undefined;

    const newMessage: ChatMessage = {
      id: Math.random().toString(),
      username: 'You',
      message: inputMessage,
      action,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);

    if (action === 'plus') {
      onPointsChange(100);
    } else if (action === 'minus') {
      onPointsChange(-100);
    }

    setInputMessage('');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 p-4 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[32rem] bg-black/80 backdrop-blur-xl rounded-xl border border-blue-500/30 flex flex-col overflow-hidden shadow-2xl">
      <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-b border-blue-500/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-400" />
          <h3 className="font-bold text-white">Quantum Chat</h3>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-blue-500/50 scrollbar-track-transparent">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col gap-1 ${
              msg.username === 'You' ? 'items-end' : 'items-start'
            }`}
          >
            <div className="text-xs text-gray-400">{msg.username}</div>
            <div
              className={`px-3 py-2 rounded-lg max-w-[80%] ${
                msg.action === 'plus'
                  ? 'bg-green-500/20 border border-green-500 text-green-400'
                  : msg.action === 'minus'
                  ? 'bg-red-500/20 border border-red-500 text-red-400'
                  : msg.username === 'You'
                  ? 'bg-blue-500/20 border border-blue-500 text-blue-400'
                  : 'bg-gray-700/50 text-white'
              }`}
            >
              {msg.action ? (
                <div className="flex items-center gap-2">
                  {msg.action === 'plus' ? (
                    <Plus className="w-4 h-4" />
                  ) : (
                    <Minus className="w-4 h-4" />
                  )}
                  <span className="font-bold">{msg.action === 'plus' ? '+100' : '-100'} $NEURAL</span>
                </div>
              ) : (
                msg.message
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-gray-900/50 border-t border-blue-500/30">
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => {
              setInputMessage('+');
              setTimeout(() => sendMessage(), 100);
            }}
            className="flex-1 py-2 bg-green-500/20 border border-green-500 text-green-400 rounded-lg hover:bg-green-500/40 transition-all font-bold flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            +100
          </button>
          <button
            onClick={() => {
              setInputMessage('-');
              setTimeout(() => sendMessage(), 100);
            }}
            className="flex-1 py-2 bg-red-500/20 border border-red-500 text-red-400 rounded-lg hover:bg-red-500/40 transition-all font-bold flex items-center justify-center gap-2"
          >
            <Minus className="w-4 h-4" />
            -100
          </button>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

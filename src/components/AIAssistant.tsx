import React from 'react';
import { MessageSquare, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { aiModel } from '@/services/aiService';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: Date;
}

const AIAssistant = () => {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your DevOps AI assistant. I can help you with infrastructure queries, CI/CD debugging, or Kubernetes configurations. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const chat = aiModel.startChat({
        history: messages.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }))
      });

      const result = await chat.sendMessage(input);
      const response = await result.response;
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text(),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col bg-[#1a1b1e] border border-[#2a2b2e] rounded-2xl overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-[#2a2b2e] bg-[#1a1b1e] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-500">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">DevOps ChatOps</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-gray-500 font-medium">AI Engine Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-600/10 rounded-full text-blue-500 text-xs font-bold">
          <Sparkles size={14} />
          Gemini 1.5 Flash
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex gap-4 max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                msg.role === 'assistant' ? "bg-blue-600 text-white" : "bg-[#2a2b2e] text-gray-400"
              )}>
                {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed",
                msg.role === 'assistant' 
                  ? "bg-[#2a2b2e] text-gray-200 rounded-tl-none" 
                  : "bg-blue-600 text-white rounded-tr-none"
              )}>
                {msg.content}
                <div className={cn(
                  "text-[10px] mt-2 opacity-50",
                  msg.role === 'user' ? "text-right" : ""
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Bot size={18} />
            </div>
            <div className="bg-[#2a2b2e] p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-blue-500" />
              <span className="text-sm text-gray-400">Thinking...</span>
            </div>
          </motion.div>
        )}
      </div>

      <div className="p-6 border-t border-[#2a2b2e] bg-[#1a1b1e]">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative"
        >
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about your infrastructure..."
            className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl py-4 pl-6 pr-14 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-lg transition-all flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-[10px] text-gray-600 mt-3 text-center uppercase tracking-widest font-bold">
          AI can make mistakes. Verify critical configurations.
        </p>
      </div>
    </div>
  );
};

export default AIAssistant;

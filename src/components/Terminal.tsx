import React from 'react';
import { Terminal as TerminalIcon, Play, Square, Trash2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const Terminal = () => {
  const [lines, setLines] = React.useState<string[]>([
    'DevOps AI Platform [Version 1.0.0]',
    '(c) 2026 AI-Powered DevOps Automation. All rights reserved.',
    '',
    'Type "help" to see available commands.',
    ''
  ]);
  const [input, setInput] = React.useState('');
  const terminalRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newLines = [...lines, `> ${input}`];
    
    const cmd = input.toLowerCase().trim();
    if (cmd === 'help') {
      newLines.push('Available commands:', '  - status: Check system status', '  - deploy: Trigger a mock deployment', '  - logs: Show recent logs', '  - clear: Clear the terminal', '  - help: Show this help message');
    } else if (cmd === 'status') {
      newLines.push('System Status: ONLINE', 'CPU: 42%', 'Memory: 2.4GB / 8.0GB', 'Active Pipelines: 3');
    } else if (cmd === 'deploy') {
      newLines.push('Initiating deployment sequence...', '[1/3] Building image...', '[2/3] Pushing to registry...', '[3/3] Updating K8s cluster...', 'Deployment SUCCESSFUL.');
    } else if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    } else {
      newLines.push(`Command not found: ${cmd}`);
    }

    newLines.push('');
    setLines(newLines);
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col bg-[#0d0e11] border border-[#2a2b2e] rounded-2xl overflow-hidden shadow-2xl font-mono">
      <div className="bg-[#1a1b1e] px-4 py-3 border-b border-[#2a2b2e] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-xs font-bold ml-4">
            <TerminalIcon size={14} />
            <span>bash — devops-ai-terminal</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-500 hover:text-green-500 transition-colors">
            <Play size={16} />
          </button>
          <button className="text-gray-500 hover:text-red-500 transition-colors">
            <Square size={16} />
          </button>
          <button 
            onClick={() => setLines([])}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-6 text-sm leading-relaxed scroll-smooth"
      >
        {lines.map((line, i) => (
          <div key={i} className={cn(
            "min-h-[1.5rem]",
            line.startsWith('>') ? "text-blue-400 font-bold" : "text-gray-300",
            line.includes('SUCCESSFUL') ? "text-green-400" : "",
            line.includes('Command not found') ? "text-red-400" : ""
          )}>
            {line}
          </div>
        ))}
        <form onSubmit={handleCommand} className="flex items-center gap-2 mt-2">
          <ChevronRight size={16} className="text-blue-500 shrink-0" />
          <input 
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white p-0 m-0"
          />
        </form>
      </div>
    </div>
  );
};

import { cn } from '@/lib/utils';
export default Terminal;

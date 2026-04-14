import React from 'react';
import { 
  LayoutDashboard, 
  GitBranch, 
  Terminal, 
  MessageSquare, 
  Settings, 
  ShieldCheck, 
  Activity,
  Box,
  Cloud,
  LogOut,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
  const [isOpen, setIsOpen] = React.useState(true);
  const { logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pipelines', label: 'Pipelines', icon: GitBranch },
    { id: 'logs', label: 'Log Analysis', icon: Activity },
    { id: 'assistant', label: 'AI Assistant', icon: MessageSquare },
    { id: 'terminal', label: 'Web Terminal', icon: Terminal },
    { id: 'kubernetes', label: 'K8s Config', icon: Box },
    { id: 'security', label: 'DevSecOps', icon: ShieldCheck },
    { id: 'infrastructure', label: 'Infrastructure', icon: Cloud },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <motion.div 
      initial={false}
      animate={{ width: isOpen ? 260 : 80 }}
      className="h-screen bg-[#151619] border-r border-[#2a2b2e] flex flex-col transition-all duration-300 ease-in-out relative"
    >
      <div className="p-6 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">DevOps AI</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-[#2a2b2e] rounded-lg text-gray-400 transition-colors"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative",
              activeTab === item.id 
                ? "bg-blue-600/10 text-blue-500" 
                : "text-gray-400 hover:bg-[#2a2b2e] hover:text-gray-200"
            )}
          >
            <item.icon size={22} className={cn(
              "shrink-0 transition-transform duration-200",
              activeTab === item.id ? "scale-110" : "group-hover:scale-110"
            )} />
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-medium text-sm"
              >
                {item.label}
              </motion.span>
            )}
            {activeTab === item.id && (
              <motion.div 
                layoutId="active-pill"
                className="absolute left-0 w-1 h-6 bg-blue-600 rounded-r-full"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-[#2a2b2e]">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 p-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all"
        >
          <LogOut size={22} />
          {isOpen && <span className="font-medium text-sm">Sign Out</span>}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;

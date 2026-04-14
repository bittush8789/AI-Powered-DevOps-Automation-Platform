/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PipelineGenerator from './components/PipelineGenerator';
import AIAssistant from './components/AIAssistant';
import Terminal from './components/Terminal';
import K8sGenerator from './components/K8sGenerator';
import LogAnalyzer from './components/LogAnalyzer';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './contexts/AuthContext';
import { ShieldCheck, LogIn, Loader2 } from 'lucide-react';

export default function App() {
  const { user, loading, signIn } = useAuth();
  const [activeTab, setActiveTab] = React.useState('dashboard');

  if (loading) {
    return (
      <div className="h-screen bg-[#0d0e11] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500 w-12 h-12" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen bg-[#0d0e11] flex items-center justify-center p-6">
        <div className="bg-[#1a1b1e] border border-[#2a2b2e] p-12 rounded-3xl max-w-md w-full text-center space-y-8 shadow-2xl">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg shadow-blue-600/20">
            <ShieldCheck size={40} />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">DevOps AI</h1>
            <p className="text-gray-400">Sign in to access your AI-powered DevOps automation dashboard.</p>
          </div>
          <button
            onClick={signIn}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-600/20"
          >
            <LogIn size={20} />
            Sign in with Google
          </button>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">
            Secure Enterprise Access
          </p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'pipelines':
        return <PipelineGenerator />;
      case 'logs':
        return <LogAnalyzer />;
      case 'assistant':
        return <AIAssistant />;
      case 'terminal':
        return <Terminal />;
      case 'kubernetes':
        return <K8sGenerator />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500">
            <h2 className="text-2xl font-bold">Coming Soon</h2>
            <p>The {activeTab} module is currently under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#0d0e11] text-gray-100 overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/5 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto p-8 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}


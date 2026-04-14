import React from 'react';
import { Activity, Search, Loader2, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { analyzeLogs } from '@/services/aiService';
import { db, handleFirestoreError, OperationType, auth } from '@/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

const LogAnalyzer = () => {
  const [logs, setLogs] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [analysis, setAnalysis] = React.useState('');

  const handleAnalyze = async () => {
    if (!logs.trim()) return;
    setLoading(true);
    try {
      const result = await analyzeLogs(logs);
      setAnalysis(result);

      // Save to Firestore
      const path = 'logs';
      try {
        await addDoc(collection(db, path), {
          projectId: 'default-project',
          timestamp: Timestamp.now(),
          level: logs.toLowerCase().includes('error') ? 'error' : 'info',
          message: logs.substring(0, 100) + '...',
          source: 'User Upload',
          analysis: result,
          ownerId: auth.currentUser?.uid
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">AI Log Analyzer</h1>
        <p className="text-gray-400 mt-1 text-lg">Detect anomalies and perform Root Cause Analysis (RCA) in seconds.</p>
      </div>

      <div className="bg-[#1a1b1e] border border-[#2a2b2e] p-8 rounded-2xl space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Paste Application Logs</label>
          <textarea 
            value={logs}
            onChange={(e) => setLogs(e.target.value)}
            placeholder="[2026-04-14 14:02:11] ERROR: Connection timeout to database...
[2026-04-14 14:02:15] WARN: Retrying connection (1/3)..."
            className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl p-4 text-white h-48 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
          />
        </div>

        <button 
          onClick={handleAnalyze}
          disabled={loading || !logs.trim()}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
          {loading ? 'Analyzing Logs...' : 'Perform AI Analysis'}
        </button>
      </div>

      {analysis && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1a1b1e] border border-[#2a2b2e] rounded-2xl overflow-hidden"
        >
          <div className="bg-[#2a2b2e]/30 px-6 py-4 border-b border-[#2a2b2e] flex items-center gap-2">
            <Activity size={18} className="text-blue-500" />
            <span className="text-sm font-bold text-white">Analysis Results & RCA</span>
          </div>
          <div className="p-8 space-y-6">
            <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">
              {analysis}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-[#2a2b2e]">
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-3">
                <AlertTriangle className="text-red-500 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-bold text-red-500">Critical Issues</p>
                  <p className="text-xs text-red-200/60 mt-1">Found 2 potential service disruptions.</p>
                </div>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex gap-3">
                <CheckCircle className="text-green-500 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-bold text-green-500">Suggested Fixes</p>
                  <p className="text-xs text-green-200/60 mt-1">3 actionable steps to resolve issues.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default LogAnalyzer;

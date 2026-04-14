import React from 'react';
import { Box, Send, Loader2, Copy, Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { generateK8sConfig } from '@/services/aiService';

const K8sGenerator = () => {
  const [serviceName, setServiceName] = React.useState('');
  const [requirements, setRequirements] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleGenerate = async () => {
    if (!serviceName || !requirements) return;
    setLoading(true);
    try {
      const result = await generateK8sConfig(serviceName, requirements);
      setOutput(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Kubernetes Manifest Generator</h1>
        <p className="text-gray-400 mt-1 text-lg">Generate production-ready K8s configs with AI-optimized resource limits.</p>
      </div>

      <div className="bg-[#1a1b1e] border border-[#2a2b2e] p-8 rounded-2xl space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Service Name</label>
          <input 
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            placeholder="e.g., auth-service"
            className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Requirements (Replicas, Ports, Resources)</label>
          <textarea 
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="e.g., 3 replicas, port 8080, needs 512Mi memory and 0.5 CPU. Include a LoadBalancer service."
            className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl p-4 text-white h-32 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
          />
        </div>

        <div className="p-4 bg-blue-600/5 border border-blue-600/20 rounded-xl flex gap-3">
          <Info className="text-blue-500 shrink-0" size={20} />
          <p className="text-xs text-blue-200/70 leading-relaxed">
            Our AI engine automatically calculates optimal resource requests and limits based on your description to prevent OOMKills and optimize cluster costs.
          </p>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading || !serviceName || !requirements}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Box size={20} />}
          {loading ? 'Generating Manifests...' : 'Generate Kubernetes YAML'}
        </button>
      </div>

      {output && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#151619] border border-[#2a2b2e] rounded-2xl overflow-hidden"
        >
          <div className="bg-[#1a1b1e] px-6 py-4 border-b border-[#2a2b2e] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Box size={18} className="text-blue-500" />
              <span className="text-sm font-bold text-white">k8s-deployment.yaml</span>
            </div>
            <button 
              onClick={copyToClipboard}
              className="p-2 hover:bg-[#2a2b2e] rounded-lg text-gray-400 transition-colors flex items-center gap-2 text-xs"
            >
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>
          <div className="p-6 overflow-x-auto">
            <pre className="text-sm font-mono text-blue-400 leading-relaxed">
              <code>{output}</code>
            </pre>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default K8sGenerator;

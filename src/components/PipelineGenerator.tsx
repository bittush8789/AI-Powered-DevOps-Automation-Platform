import React from 'react';
import { GitBranch, Send, Loader2, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { generatePipeline } from '@/services/aiService';
import { db, handleFirestoreError, OperationType, auth } from '@/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

const PipelineGenerator = () => {
  const [projectType, setProjectType] = React.useState('Node.js');
  const [requirements, setRequirements] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [output, setOutput] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleGenerate = async () => {
    if (!requirements) return;
    setLoading(true);
    try {
      const result = await generatePipeline(projectType, requirements);
      setOutput(result);
      
      // Save to Firestore
      const path = 'pipelines';
      try {
        await addDoc(collection(db, path), {
          name: `${projectType} Pipeline`,
          projectId: 'default-project', // Mock project ID for now
          status: 'pending',
          type: projectType.toLowerCase().includes('github') ? 'github-actions' : 'github-actions', // Simplified
          configYaml: result,
          lastRun: 'Just now',
          createdAt: Timestamp.now(),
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

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">CI/CD Pipeline Generator</h1>
        <p className="text-gray-400 mt-1 text-lg">Automate your workflow with AI-generated YAML configurations.</p>
      </div>

      <div className="bg-[#1a1b1e] border border-[#2a2b2e] p-8 rounded-2xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Project Type</label>
            <select 
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              <option>Node.js</option>
              <option>Python (FastAPI)</option>
              <option>Go</option>
              <option>Java (Spring Boot)</option>
              <option>Rust</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Target Platform</label>
            <select className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
              <option>GitHub Actions</option>
              <option>GitLab CI</option>
              <option>CircleCI</option>
              <option>Azure DevOps</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Requirements & Steps</label>
          <textarea 
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="e.g., Run lint, unit tests, build docker image, and deploy to staging on push to main branch."
            className="w-full bg-[#151619] border border-[#2a2b2e] rounded-xl p-4 text-white h-32 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
          />
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading || !requirements}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
          {loading ? 'Generating Pipeline...' : 'Generate YAML Configuration'}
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
              <GitBranch size={18} className="text-blue-500" />
              <span className="text-sm font-bold text-white">Generated workflow.yml</span>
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

export default PipelineGenerator;

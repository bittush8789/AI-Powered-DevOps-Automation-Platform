import React from 'react';
import { 
  Activity, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap,
  Cpu,
  Database,
  Globe,
  ChevronRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { db, handleFirestoreError, OperationType } from '@/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { Pipeline } from '@/types';

const data = [
  { name: '00:00', cpu: 45, mem: 60, latency: 120 },
  { name: '04:00', cpu: 52, mem: 65, latency: 135 },
  { name: '08:00', cpu: 85, mem: 80, latency: 210 },
  { name: '12:00', cpu: 70, mem: 75, latency: 180 },
  { name: '16:00', cpu: 90, mem: 85, latency: 250 },
  { name: '20:00', cpu: 60, mem: 70, latency: 150 },
  { name: '23:59', cpu: 40, mem: 62, latency: 110 },
];

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-[#1a1b1e] border border-[#2a2b2e] p-6 rounded-2xl"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-blue-600/10 rounded-xl text-blue-500">
        <Icon size={24} />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
        trend === 'up' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
      )}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-white mt-1">{value}</p>
  </motion.div>
);

const Dashboard = () => {
  const [pipelines, setPipelines] = React.useState<Pipeline[]>([]);

  React.useEffect(() => {
    const q = query(collection(db, 'pipelines'), orderBy('lastRun', 'desc'), limit(5));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const pipelineData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Pipeline[];
      setPipelines(pipelineData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'pipelines');
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Overview</h1>
          <p className="text-gray-400 mt-1 text-lg">Real-time infrastructure and pipeline health.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#2a2b2e] text-white rounded-xl hover:bg-[#3a3b3e] transition-colors text-sm font-medium">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium">
            New Project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Pipelines" value="12" change="+2.5%" icon={Zap} trend="up" />
        <StatCard title="CPU Usage" value="68%" change="+12%" icon={Cpu} trend="up" />
        <StatCard title="Memory Usage" value="4.2 GB" change="-5%" icon={Database} trend="down" />
        <StatCard title="Global Latency" value="142ms" change="-18ms" icon={Globe} trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1a1b1e] border border-[#2a2b2e] p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-white">Performance Metrics</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-xs text-gray-400">CPU</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full" />
                <span className="text-xs text-gray-400">Memory</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2b2e" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151619', border: '1px solid #2a2b2e', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="cpu" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCpu)" strokeWidth={2} />
                <Area type="monotone" dataKey="mem" stroke="#a855f7" fillOpacity={1} fill="url(#colorMem)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1a1b1e] border border-[#2a2b2e] p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Recent Pipelines</h3>
          <div className="space-y-6">
            {pipelines.length > 0 ? pipelines.map((pipe, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-2 rounded-lg",
                    pipe.status === 'success' ? "bg-green-500/10 text-green-500" : 
                    pipe.status === 'failed' ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500"
                  )}>
                    {pipe.status === 'success' ? <CheckCircle2 size={18} /> : 
                     pipe.status === 'failed' ? <XCircle size={18} /> : <Clock size={18} />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{pipe.name}</p>
                    <p className="text-xs text-gray-500">{pipe.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-gray-400">{pipe.lastRun}</p>
                  <ChevronRight size={14} className="text-gray-600 ml-auto mt-1" />
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500 text-sm">
                No pipelines found.
              </div>
            )}
          </div>
          <button className="w-full mt-8 py-3 bg-[#2a2b2e] text-gray-400 rounded-xl hover:text-white transition-all text-sm font-medium">
            View All History
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

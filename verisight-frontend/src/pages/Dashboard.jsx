import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, CheckCircle, ShieldAlert, Activity, Users, Database } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: "Total Scans", value: "1,245", icon: Database, color: "text-brand-500" },
    { title: "Fakes Detected", value: "892", icon: ShieldAlert, color: "text-accent-warning" },
    { title: "Verified Real", value: "353", icon: CheckCircle, color: "text-accent-green" },
    { title: "Active Users", value: "48", icon: Users, color: "text-gray-400" },
  ];

  const recentScans = [
    { id: "SCAN-429", type: "Video", result: "Fake", conf: "98.2%", time: "2 min ago", icon: Activity },
    { id: "SCAN-428", type: "Image", result: "Real", conf: "95.1%", time: "15 min ago", icon: Activity },
    { id: "SCAN-427", type: "News", result: "Fake", conf: "89.4%", time: "1 hour ago", icon: Activity },
    { id: "SCAN-426", type: "Video", result: "Fake", conf: "99.9%", time: "3 hours ago", icon: Activity },
  ];

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto p-6 pt-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 border-b border-white/5 pb-6">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <LayoutDashboard className="w-8 h-8 text-brand-500" /> System Overview
        </h1>
        <p className="text-gray-400 mt-2">Real-time statistics from the RealityLens inference engine.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => {
           const Icon = stat.icon;
           return (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: idx * 0.1 }}
               className="glass-card p-6 rounded-2xl flex items-center justify-between border border-white/5 hover:border-brand-500/30 transition-colors"
             >
               <div>
                 <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
                 <h3 className="text-3xl font-bold">{stat.value}</h3>
               </div>
               <div className="p-4 bg-dark-900 rounded-full shadow-inner">
                 <Icon className={`w-6 h-6 ${stat.color}`} />
               </div>
             </motion.div>
           )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Scans Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/5"
        >
          <h3 className="text-xl font-bold mb-6">Recent Anomaly Detections</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm border-b border-white/10">
                  <th className="pb-3 font-medium">Scan ID</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Verdict</th>
                  <th className="pb-3 font-medium">Confidence</th>
                  <th className="pb-3 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {recentScans.map((scan, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-dark-800/50 transition-colors">
                    <td className="py-4 font-mono text-sm text-brand-500">{scan.id}</td>
                    <td className="py-4 text-sm">{scan.type}</td>
                    <td className="py-4">
                      <span className={`text-xs px-2 py-1 rounded-md font-medium ${scan.result === 'Fake' ? 'bg-accent-warning/20 text-accent-warning' : 'bg-accent-green/20 text-accent-green'}`}>
                        {scan.result}
                      </span>
                    </td>
                    <td className="py-4 text-sm font-semibold">{scan.conf}</td>
                    <td className="py-4 text-sm text-gray-400">{scan.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-1 glass-card rounded-2xl p-6 border border-white/5 flex flex-col gap-6"
        >
          <h3 className="text-xl font-bold">API Health</h3>
          <div className="space-y-4">
             <div className="flex justify-between items-center bg-dark-900 p-4 rounded-xl">
               <span className="text-sm font-medium">Video (rPPG + CNN)</span>
               <span className="flex items-center gap-2 text-accent-green text-sm"><span className="w-2 h-2 rounded-full bg-accent-green"></span> Online (42ms)</span>
             </div>
             <div className="flex justify-between items-center bg-dark-900 p-4 rounded-xl">
               <span className="text-sm font-medium">Image (ELA Engine)</span>
               <span className="flex items-center gap-2 text-accent-green text-sm"><span className="w-2 h-2 rounded-full bg-accent-green"></span> Online (18ms)</span>
             </div>
             <div className="flex justify-between items-center bg-dark-900 p-4 rounded-xl">
               <span className="text-sm font-medium">News (BERT NLP)</span>
               <span className="flex items-center gap-2 text-accent-green text-sm"><span className="w-2 h-2 rounded-full bg-accent-green"></span> Online (35ms)</span>
             </div>
             <div className="flex justify-between items-center bg-dark-900 p-4 rounded-xl border border-brand-500/30">
               <span className="text-sm font-medium">Database (MongoDB)</span>
               <span className="flex items-center gap-2 text-accent-green text-sm"><span className="w-2 h-2 rounded-full bg-accent-green"></span> Synced</span>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Activity, CheckCircle, XCircle } from 'lucide-react';

const DetectionReports = () => {
  // Mock data for recent reports
  const [reports] = useState([
    { id: 'RPT-8492', date: '2026-03-31 16:45', type: 'Live Stream', status: 'Authentic', confidence: 98.2, fakeScore: 1.8 },
    { id: 'RPT-8491', date: '2026-03-31 16:30', type: 'File Upload (video.mp4)', status: 'Deepfake', confidence: 95.5, fakeScore: 89.4 },
    { id: 'RPT-8490', date: '2026-03-31 15:10', type: 'File Upload (doc.pdf)', status: 'Authentic', confidence: 94.3, fakeScore: 5.7 },
  ]);

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto p-4 lg:p-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <FileText className="w-8 h-8 text-brand-500" />
            DETECTION REPORTS
          </h1>
          <p className="text-sm text-gray-400 mt-2">Historical forensics log and live scan summaries.</p>
        </div>
        <button className="flex items-center gap-2 bg-dark-800 hover:bg-dark-700 px-4 py-2 rounded-lg border border-white/10 transition-colors text-sm">
          <Download className="w-4 h-4" />
          Export All CSV
        </button>
      </div>

      <div className="grid gap-4">
        {reports.map((report, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={report.id} 
            className="glass-card flex flex-col md:flex-row justify-between items-center p-6 rounded-2xl border border-white/5 hover:border-brand-500/30 transition-all"
          >
            <div className="flex items-center gap-6 mb-4 md:mb-0">
              <div className={`p-4 rounded-full ${report.status === 'Deepfake' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                {report.status === 'Deepfake' ? <XCircle className="w-6 h-6" /> : <CheckCircle className="w-6 h-6" />}
              </div>
              
              <div>
                <h3 className="font-bold text-lg">{report.id} <span className="text-gray-500 text-sm font-normal ml-2">{report.date}</span></h3>
                <p className="text-gray-400 text-sm flex items-center gap-2 mt-1">
                  <Activity className="w-3 h-3" /> {report.type}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Status</p>
                <p className={`font-bold ${report.status === 'Deepfake' ? 'text-red-400' : 'text-green-400'}`}>{report.status}</p>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Confidence</p>
                <p className="font-mono font-bold text-white">{report.confidence}%</p>
              </div>

              <button className="px-4 py-2 rounded-lg bg-brand-500/10 text-brand-400 hover:bg-brand-500/20 text-sm font-medium transition-colors border border-brand-500/20">
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DetectionReports;

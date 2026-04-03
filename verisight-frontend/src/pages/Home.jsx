import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, Video, Image as ImageIcon, FileText } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  const features = [
    { title: 'Video Analysis', icon: Video, path: '/video', desc: 'Detect deepfakes, rPPG pulse anomalies & more.', color: 'text-brand-500' },
    { title: 'Image Analysis', icon: ImageIcon, path: '/image', desc: 'Error Level Analysis & AI manipulation detection.', color: 'text-accent-warning' },
    { title: 'News Analysis', icon: FileText, path: '/news', desc: 'BERT-based fact checking and sentiment analysis.', color: 'text-accent-green' },
  ];

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center p-6 relative overflow-hidden min-h-[calc(100vh-4rem)]">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-red/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 text-center max-w-4xl"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="p-4 rounded-2xl glass-card">
            <ShieldAlert className="w-16 h-16 text-brand-500 drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]" />
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Uncover the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-600">Truth</span><br />
          in a Synthetic World
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          RealityLens is an advanced AI Fake Detection System. We analyze videos, images, and news using cutting-edge Explainable AI to reveal what's real and what's generated.
        </motion.p>

        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Link to={feature.path} className="block w-full h-full">
                  <div className="glass-card hover:bg-dark-800/80 transition-all duration-300 p-8 rounded-2xl flex flex-col items-center gap-4 group cursor-pointer border-t border-white/5 hover:border-brand-500/30 w-full">
                    <div className="p-4 rounded-xl bg-dark-900 shadow-inner group-hover:scale-110 transition-transform duration-300">
                      <Icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-gray-400 text-sm text-center">{feature.desc}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;

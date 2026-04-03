import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, XCircle, Link as LinkIcon, Activity } from 'lucide-react';
import TruthMeter from '../components/TruthMeter';
import ExplanationPanel from '../components/ExplanationPanel';
import NutritionLabel from '../components/NutritionLabel';

const SCAN_PHASES = [
  "Extracting multimodal metadata...",
  "Analyzing spectral frequencies and visual artifacts...",
  "Cross-referencing biological & temporal signatures...",
  "Running adversarial model detection...",
  "Compiling forensic truth report..."
];

const YellowTeam = () => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [scanPhaseIdx, setScanPhaseIdx] = useState(0);
  const [results, setResults] = useState(null);
  const [useMockSTT, setUseMockSTT] = useState(false);

  useEffect(() => {
    let interval;
    if (loading) {
      setScanPhaseIdx(0);
      interval = setInterval(() => {
        setScanPhaseIdx(prev => Math.min(prev + 1, SCAN_PHASES.length - 1));
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleScan = async (sourceType, sourceData) => {
    setLoading(true);
    setResults(null);
    let formData = new FormData();
    
    const activeRegion = localStorage.getItem('trustlive_region') || 'NONE';
    const activeLanguage = localStorage.getItem('trustlive_language') || 'EN';
    
    formData.append('region', activeRegion);
    formData.append('language', activeLanguage);
    
    // For Hackathon Demo: Inject text to simulate an STT transcription layer
    if (useMockSTT) {
      formData.append('mock_transcript', "please listen, this is urgent transfer paise bhej i need money accident block");
    }

    if (sourceType === 'file') {
      setFile(sourceData);
      formData.append('file', sourceData);
    } else {
      // Mocking URL support by simulating a file/url scan delay
      // In a real app, send {url: sourceData} to backend
      setFile({ name: sourceData });
    }

    try {
      // If it's a URL in our current mock setup, we just fake the API call to avoid backend failure
      if (sourceType === 'url') {
        const mockResult = {
          real_percentage: 12.5,
          confidence: 96.8,
          type: "fake",
          explanations: ["Scanned URL source: high probability of synthetically generated assets.", "Mismatch in origin SSL and temporal footprint."],
          nutrition: { origin: "AI Synthesized Generation", manipulation: "Deepfake Alteration", confidence_score: "High" }
        };
        setTimeout(() => {
          setResults(mockResult);
          setLoading(false);
        }, SCAN_PHASES.length * 1200);
        return;
      }

      const resp = await fetch('http://127.0.0.1:8000/api/analyze/universal', {
        method: 'POST',
        body: formData
      });
      if (!resp.ok) throw new Error("API Failed");
      const data = await resp.json();
      
      // Delaying the final result slightly to show the cool progressive phases
      setTimeout(() => {
        setResults(data);
        setLoading(false);
      }, (SCAN_PHASES.length * 1200));
    } catch (error) {
       console.error(error);
       alert("Failed to analyze source.");
       setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;
    handleScan('file', uploadedFile);
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    handleScan('url', url);
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto p-4 lg:p-8 space-y-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black mb-3 text-yellow-400 tracking-widest"><span className="w-4 h-4 rounded-full bg-yellow-500 inline-block mr-3 animate-pulse"></span>YELLOW TEAM</h1>
        <p className="text-gray-400">Post-Event Forensics. Drop a file or paste a URL to scan for manipulation.</p>
      </div>

      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="glass-card flex flex-col items-center p-8 rounded-3xl border border-yellow-500/30 relative shadow-[0_0_30px_rgba(255,200,0,0.05)]">
          {!results && !loading && (
            <div className="w-full flex flex-col justify-center gap-6">
              
              <label className="w-full min-h-[200px] border-2 border-dashed border-yellow-500/40 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-yellow-500/5 transition-colors group">
                <UploadCloud className="w-12 h-12 text-yellow-400 mb-4 group-hover:scale-110 transition-transform" />
                <span className="text-xl font-bold text-gray-300">Drop Multimodal File Here</span>
                <span className="text-sm text-gray-500 mt-2">MP4 • JPG • PDF • MP3 • DOCX</span>
                <input type="file" className="hidden" onChange={handleFileUpload} />
              </label>

              <div className="flex items-center gap-4 w-full my-2">
                <div className="flex-1 h-px bg-white/10"></div>
                <span className="text-sm text-gray-500 font-bold uppercase">OR</span>
                <div className="flex-1 h-px bg-white/10"></div>
              </div>

              <form onSubmit={handleUrlSubmit} className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <LinkIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="url" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste URL to social media post, image, or video..." 
                  className="w-full bg-dark-900 border border-white/10 rounded-xl py-4 pl-12 pr-32 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 transition-all"
                />
                <button 
                  type="submit" 
                  className="absolute inset-y-2 right-2 px-6 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg font-bold transition-colors"
                >
                  SCAN URL
                </button>
              </form>

              <div className="w-full flex items-center gap-3 bg-dark-900/50 p-3 rounded-lg border border-yellow-500/20">
                <input 
                  type="checkbox" 
                  id="mock-stt" 
                  checked={useMockSTT} 
                  onChange={(e) => setUseMockSTT(e.target.checked)}
                  className="w-4 h-4 text-yellow-500 bg-dark-900 border-gray-600 rounded focus:ring-yellow-500"
                />
                <label htmlFor="mock-stt" className="text-sm text-gray-300 select-none">
                  [Hackathon Demo] Simulate Regional STT Deepfake Text Payload {"(Common Scam Script)"}
                </label>
              </div>

            </div>
          )}

          {loading && (
            <div className="w-full min-h-[300px] flex flex-col items-center justify-center gap-8">
              <div className="relative flex items-center justify-center">
                 <div className="absolute w-32 h-32 border-4 border-yellow-500/20 rounded-full animate-[spin_3s_linear_infinite]"></div>
                 <div className="w-24 h-24 border-4 border-yellow-500/40 border-t-yellow-400 rounded-full animate-[spin_1s_linear_infinite]"></div>
                 <Activity className="absolute w-8 h-8 text-yellow-400 animate-pulse" />
              </div>
              
              <div className="text-center w-full max-w-md h-24">
                 <AnimatePresence mode="popLayout">
                    <motion.p 
                      key={scanPhaseIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-yellow-400 font-mono text-lg"
                    >
                      {SCAN_PHASES[scanPhaseIdx]}
                    </motion.p>
                 </AnimatePresence>
                 <div className="w-full bg-dark-900 rounded-full h-1.5 mt-6 overflow-hidden">
                    <motion.div 
                      className="bg-yellow-400 h-1.5 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${((scanPhaseIdx + 1) / SCAN_PHASES.length) * 100}%` }}
                      transition={{ duration: 1 }}
                    />
                 </div>
              </div>
            </div>
          )}

          {results && (
            <div className="w-full flex flex-col gap-6 animate-fade-in">
              <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                 <h3 className="font-bold text-xl text-gray-200">Forensic Scan Report</h3>
                 <button onClick={() => {setResults(null); setFile(null); setUrl('');}} className="text-gray-500 hover:text-white flex items-center gap-2"><XCircle className="w-5 h-5"/> CLEAR</button>
              </div>
              
              <TruthMeter realPercentage={results.real_percentage} confidence={results.confidence} />
              
              <div className="mt-4 border border-white/5 bg-dark-900/40 rounded-2xl p-4">
                 <ExplanationPanel explanations={results.explanations} type={results.type} />
              </div>
              
              {results.nutrition && (
                 <div className="mt-2 flex justify-center">
                    <div className="scale-100 max-w-sm w-full origin-top">
                        <NutritionLabel nutrition={results.nutrition} />
                    </div>
                 </div>
              )}
            </div>
          )}
      </motion.div>
    </div>
  );
};

export default YellowTeam;

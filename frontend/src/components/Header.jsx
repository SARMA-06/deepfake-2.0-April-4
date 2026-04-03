import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Bell, ArrowLeft, Activity, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { systemService } from '../services/api';

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan',
  'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia',
  'Bosnia', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada',
  'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba',
  'Cyprus', 'Czechia', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Estonia',
  'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala',
  'Guinea', 'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland',
  'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia',
  'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali',
  'Malta', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco',
  'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria',
  'North Korea', 'Norway', 'Oman', 'Pakistan', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines',
  'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles',
  'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain',
  'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand',
  'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'UAE',
  'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
];

const LANGUAGES = [
  'English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Hindi', 'Arabic', 'Portuguese', 'Russian',
  'Bengali', 'Tamil', 'Telugu', 'Urdu', 'Punjabi', 'Malayalam', 'Kannada', 'Korean', 'Italian', 'Vietnamese',
  'Turkish', 'Thai', 'Persian', 'Polish', 'Dutch', 'Malay', 'Indonesian', 'Greek', 'Hebrew', 'Swedish',
  'Standard Modern Arabic', 'Cantoness', 'Amharic', 'Yoruba', 'Zulu'
];

const TOP_60_SERVERS = [
  'UNITED STATES', 'CHINA', 'GERMANY', 'INDIA', 'JAPAN', 'UNITED KINGDOM', 'FRANCE', 'ITALY', 'BRAZIL', 'CANADA',
  'RUSSIA', 'MEXICO', 'SOUTH KOREA', 'AUSTRALIA', 'SPAIN', 'INDONESIA', 'TURKEY', 'NETHERLANDS', 'SAUDI ARABIA', 'SWITZERLAND',
  'POLAND', 'TAIWAN', 'BELGIUM', 'ARGENTINA', 'SWEDEN', 'IRELAND', 'THAILAND', 'NORWAY', 'SINGAPORE', 'ISRAEL',
  'UAE', 'PHILIPPINES', 'VIETNAM', 'AUSTRIA', 'NIGERIA', 'EGYPT', 'DENMARK', 'MALAYSIA', 'HONG KONG', 'SOUTH AFRICA',
  'CHILE', 'ROMANIA', 'COLOMBIA', 'PAKISTAN', 'BANGLADESH', 'FINLAND', 'CZECHIA', 'PORTUGAL', 'KAZAKHSTAN', 'PERU',
  'NEW ZEALAND', 'IRAQ', 'GREECE', 'QATAR', 'ALGERIA', 'HUNGARY', 'UKRAINE', 'KUWAIT', 'MOROCCO', 'SLOVAKIA', 'ECUADOR'
];

const getOperationalServer = (country) => {
  if (!country || country.trim() === '') return '';
  const c = country.toUpperCase();
  if (TOP_60_SERVERS.includes(c)) return c;

  const mapping = {
    'BAHAMAS': 'UNITED STATES', 'BARBADOS': 'UNITED STATES', 'BELIZE': 'MEXICO', 'CUBA': 'MEXICO', 'DOMINICA': 'UNITED STATES', 'DOMINICAN REPUBLIC': 'UNITED STATES', 'HAITI': 'UNITED STATES', 'HONDURAS': 'MEXICO', 'JAMAICA': 'UNITED STATES', 'NICARAGUA': 'MEXICO', 'PANAMA': 'COLOMBIA',
    'BOLIVIA': 'PERU', 'GUYANA': 'BRAZIL', 'PARAGUAY': 'ARGENTINA', 'SURINAME': 'BRAZIL', 'URUGUAY': 'ARGENTINA', 'VENEZUELA': 'COLOMBIA',
    'ALBANIA': 'GREECE', 'ANDORRA': 'SPAIN', 'ARMENIA': 'TURKEY', 'AZERBAIJAN': 'TURKEY', 'BELARUS': 'RUSSIA', 'BOSNIA': 'HUNGARY', 'BULGARIA': 'ROMANIA', 'CROATIA': 'AUSTRIA', 'CYPRUS': 'GREECE', 'CZECHIA': 'GERMANY', 'ESTONIA': 'FINLAND', 'GEORGIA': 'TURKEY', 'ICELAND': 'NORWAY', 'LATVIA': 'SWEDEN', 'LITHUANIA': 'POLAND', 'LUXEMBOURG': 'BELGIUM', 'MALTA': 'ITALY', 'MOLDOVA': 'ROMANIA', 'MONACO': 'FRANCE', 'MONTENEGRO': 'GREECE', 'PORTUGAL': 'SPAIN', 'SERBIA': 'HUNGARY', 'SLOVENIA': 'AUSTRIA',
    'AFGHANISTAN': 'PAKISTAN', 'BHUTAN': 'INDIA', 'BRUNEI': 'MALAYSIA', 'CAMBODIA': 'THAILAND', 'IRAN': 'IRAQ', 'JORDAN': 'ISRAEL', 'KYRGYZSTAN': 'KAZAKHSTAN', 'LAOS': 'THAILAND', 'LEBANON': 'ISRAEL', 'MALDIVES': 'INDIA', 'MONGOLIA': 'CHINA', 'MYANMAR': 'THAILAND', 'NEPAL': 'INDIA', 'NORTH KOREA': 'SOUTH KOREA', 'OMAN': 'UAE', 'PALESTINE': 'ISRAEL', 'SRI LANKA': 'INDIA', 'SYRIA': 'IRAQ', 'TAJIKISTAN': 'KAZAKHSTAN', 'TURKMENISTAN': 'KAZAKHSTAN', 'UZBEKISTAN': 'KAZAKHSTAN', 'YEMEN': 'SAUDI ARABIA',
    'ANGOLA': 'SOUTH AFRICA', 'BENIN': 'NIGERIA', 'BOTSWANA': 'SOUTH AFRICA', 'BURKINA FASO': 'NIGERIA', 'BURUNDI': 'SOUTH AFRICA', 'CAMEROON': 'NIGERIA', 'CHAD': 'ALGERIA', 'COMOROS': 'SOUTH AFRICA', 'CONGO': 'NIGERIA', 'DJIBOUTI': 'EGYPT', 'ETHIOPIA': 'EGYPT', 'GABON': 'NIGERIA', 'GAMBIA': 'MOROCCO', 'GHANA': 'NIGERIA', 'GUINEA': 'NIGERIA', 'KENYA': 'EGYPT', 'LESOTHO': 'SOUTH AFRICA', 'LIBERIA': 'NIGERIA', 'LIBYA': 'EGYPT', 'MADAGASCAR': 'SOUTH AFRICA', 'MALAWI': 'SOUTH AFRICA', 'MALI': 'ALGERIA', 'MOZAMBIQUE': 'SOUTH AFRICA', 'NAMIBIA': 'SOUTH AFRICA', 'NIGER': 'ALGERIA', 'RWANDA': 'SOUTH AFRICA', 'SENEGAL': 'MOROCCO', 'SEYCHELLES': 'SOUTH AFRICA', 'SIERRA LEONE': 'NIGERIA', 'SOMALIA': 'UAE', 'SUDAN': 'EGYPT', 'TANZANIA': 'SOUTH AFRICA', 'TOGO': 'NIGERIA', 'TUNISIA': 'ITALY', 'UGANDA': 'EGYPT', 'ZAMBIA': 'SOUTH AFRICA', 'ZIMBABWE': 'SOUTH AFRICA',
    'FIJI': 'AUSTRALIA', 'KIRIBATI': 'AUSTRALIA', 'TONGA': 'NEW ZEALAND', 'TUVALU': 'AUSTRALIA', 'VANUATU': 'AUSTRALIA'
  };

  return mapping[c] || '';
};

const Header = ({ title = 'SentinelScan', subtitle = '', activeColor = 'cyber-blue', showBackButton = false, icon: Icon = ShieldCheck }) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [userName, setUserName] = useState('ADMIN');
  const [userDetails, setUserDetails] = useState({ email: 'sathish@google.com', country: '', language: '' });
  const [systemStatus, setSystemStatus] = useState({ trust_score: 100, logs: [], status: 'offline' });

  useEffect(() => {
    const storedName = localStorage.getItem('trustlive_username') || 'Sathish Kumar';
    setUserName(storedName);
    
    const c = localStorage.getItem('trustlive_country') || '';
    const l = localStorage.getItem('trustlive_language') || '';
    setUserDetails({
      email: localStorage.getItem('trustlive_email') || 'sathish@google.com',
      country: c,
      language: l,
    });

    // Real-time status polling
    const fetchStatus = async () => {
      try {
        const response = await systemService.getStatus();
        setSystemStatus(response.data);
      } catch (err) {
        setSystemStatus(prev => ({ ...prev, status: 'offline' }));
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCountryChange = (e) => {
    const val = e.target.value;
    setUserDetails(prev => ({ ...prev, country: val }));
    localStorage.setItem('trustlive_country', val);
  };

  const handleLanguageChange = (e) => {
    const val = e.target.value;
    setUserDetails(prev => ({ ...prev, language: val }));
    localStorage.setItem('trustlive_language', val);
  };

  return (
    <header className="flex justify-between items-center py-4 px-6 border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-4">
        {showBackButton && (
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group px-3 py-1.5 rounded-lg border border-white/5 hover:bg-white/5"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Command Center</span>
          </button>
        )}
        {showBackButton && <div className="h-6 w-px bg-white/10 mx-1" />}
        <div className="flex items-center gap-3">
          <Icon className={`w-7 h-7 text-${activeColor}`} />
          <span className="font-black text-xl text-white tracking-widest uppercase">
            {title}
            {subtitle && <span className={`text-sm font-bold text-${activeColor} ml-2 italic`}>{subtitle}</span>}
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-8 font-mono">
          <div className="flex flex-col gap-1">
             <span className="text-[8px] tracking-widest uppercase font-black opacity-30">Sector Lock</span>
             <input 
               list="country-list"
               value={userDetails.country} 
               onChange={handleCountryChange} 
               className="bg-transparent text-white font-black text-xs border-b border-white/10 focus:outline-none focus:border-white/30 cursor-text pb-1 w-28 placeholder-gray-800 transition-all"
             />
             <datalist id="country-list">
               {COUNTRIES.map(c => <option key={c} value={c} />)}
             </datalist>
          </div>
          <div className="flex flex-col gap-1">
             <span className="text-[8px] tracking-widest uppercase font-black opacity-30">Linguistic Context</span>
             <input 
               list="language-list"
               value={userDetails.language} 
               onChange={handleLanguageChange} 
               className="bg-transparent text-cyber-blue font-black text-xs border-b border-white/10 focus:outline-none focus:border-cyber-blue/30 cursor-text pb-1 w-28 placeholder-cyber-blue/20 transition-all opacity-80"
             />
             <datalist id="language-list">
               {LANGUAGES.map(l => <option key={l} value={l} />)}
             </datalist>
          </div>
        </div>

        <div className="h-8 w-px bg-white/10 mx-2" />
        
        <div className="flex items-center gap-4 relative">
          <button onClick={() => setShowNotifications(!showNotifications)} className="relative hover:bg-white/5 p-2 rounded-lg transition-all group">
            <Bell className={`w-5 h-5 transition-colors ${showNotifications ? 'text-cyber-blue' : 'text-gray-400 group-hover:text-white'}`} />
            <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse shadow-[0_0_8px_#f43f5e]" />
          </button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-12 right-0 w-[320px] bg-black/95 border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl z-50 overflow-hidden text-left ring-1 ring-white/5">
                <div className="p-3 border-b border-white/10 bg-white/5 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Tactical Feed Indicators</span>
                  <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${systemStatus.status === 'online' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'bg-rose-500/10 border-rose-500/30 text-rose-500'}`}>
                    <div className={`w-1 h-1 rounded-full ${systemStatus.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                    <span className="text-[8px] font-black uppercase">{systemStatus.status}</span>
                  </div>
                </div>
                <div className="max-h-[380px] overflow-y-auto p-2 custom-scrollbar">
                  {systemStatus.logs && systemStatus.logs.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {systemStatus.logs.map((log, i) => (
                        <div key={i} className="p-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-lg transition-all group/log">
                          <div className="flex items-center gap-2 mb-1">
                            <Activity className="w-3 h-3 text-cyber-blue opacity-50" />
                            <span className="text-[8px] text-gray-500 font-mono">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                          </div>
                          <div className="text-[10px] text-gray-300 font-bold leading-relaxed">{log}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-12 text-center opacity-20">
                        <AlertCircle className="w-12 h-12 mb-4 text-gray-500" />
                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Awaiting Signal</div>
                        <div className="text-[8px] font-mono mt-2 uppercase tracking-widest text-gray-600 italic">No active incident sequences detected.</div>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-white/5 border-t border-white/10 flex justify-between items-center">
                   <span className="text-[9px] text-gray-500 font-black uppercase">Global Trust Level</span>
                   <span className={`text-[10px] font-black ${systemStatus.trust_score < 50 ? 'text-rose-500' : 'text-emerald-500'}`}>{systemStatus.trust_score}%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3 ml-2 border-l border-white/5 pl-4 relative">
             <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setShowProfile(!showProfile)}>
                <div className="text-right flex flex-col">
                  <span className="text-xl font-black text-cyber-blue tracking-wider drop-shadow-[0_0_8px_rgba(0,245,255,0.4)] transition-all">{userName}</span>
                  <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Protector • Detector • Trustbuilder • Saviour</span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-cyber-blue/40 relative shadow-[0_0_15px_rgba(0,245,255,0.2)] group-hover:border-cyber-blue transition-all bg-gradient-to-br from-cyber-blue to-blue-800 flex items-center justify-center">
                  <span className="text-white font-black text-lg tracking-tighter">S</span>
                </div>
             </div>

             <AnimatePresence>
                {showProfile && (
                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-14 right-0 w-[360px] bg-[#050811]/98 border border-white/10 rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop-blur-2xl z-50 overflow-hidden text-center cursor-default ring-1 ring-white/5">
                    <div className="p-8 flex flex-col items-center">
                       <div className="relative">
                          <div className="absolute inset-0 bg-cyber-blue/20 blur-2xl rounded-full animate-pulse" />
                          <div className="w-24 h-24 rounded-full border-2 border-cyber-blue/40 overflow-hidden mb-6 relative shadow-[0_0_30px_rgba(0,245,255,0.3)] ring-4 ring-cyber-blue/10 bg-gradient-to-br from-cyber-blue to-blue-800 flex items-center justify-center">
                             <span className="text-white text-5xl font-black tracking-tighter">S</span>
                          </div>
                       </div>
                       <h3 className="text-2xl text-white font-black tracking-widest mb-1">{userName}</h3>
                       <p className="text-xs text-gray-500 font-medium tracking-wide mb-8">{userDetails.email}</p>
                       
                       <div className="w-full space-y-5 border-t border-white/10 pt-8 text-left">
                          <div className="flex justify-between items-center">
                             <span className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Country</span>
                             <span className="text-[11px] text-white font-black tracking-widest">{userDetails.country || '--'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                             <span className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Languages Known</span>
                             <span className="text-[11px] text-cyber-blue font-black tracking-widest">{userDetails.language || '--'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                             <span className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Operational Country Server</span>
                             <span className="text-[11px] text-cyber-blue font-black tracking-widest uppercase">{getOperationalServer(userDetails.country) || '--'}</span>
                          </div>
                       </div>
                    </div>
                    
                    <div className="p-4 bg-black/60 border-t border-white/5 mt-2">
                       <button onClick={() => { localStorage.clear(); window.location.href = '/'; }} className="w-full py-4 text-rose-500 hover:bg-rose-500/5 transition-all text-xs font-black tracking-[0.4em] uppercase">
                          Disconnect Link
                       </button>
                    </div>
                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>
    </header>
  );
};

export default Header;

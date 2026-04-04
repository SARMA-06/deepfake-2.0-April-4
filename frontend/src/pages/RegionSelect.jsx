import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Languages, ShieldCheck, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RegionSelect() {
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState('US');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [isLoading, setIsLoading] = useState(false);

  const handleModelInitialize = () => {
    setIsLoading(true);
    localStorage.setItem('trustlive_country', selectedCountry.toUpperCase());
    localStorage.setItem('trustlive_language', selectedLanguage.toUpperCase());
    
    // Simulate model engine shift
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  const COUNTRIES = [
    'AFGHANISTAN', 'ALBANIA', 'ALGERIA', 'ANDORRA', 'ANGOLA', 'ARGENTINA', 'ARMENIA', 'AUSTRALIA', 'AUSTRIA', 'AZERBAIJAN',
    'BAHAMAS', 'BAHRAIN', 'BANGLADESH', 'BARBADOS', 'BELARUS', 'BELGIUM', 'BELIZE', 'BENIN', 'BHUTAN', 'BOLIVIA',
    'BOSNIA', 'BOTSWANA', 'BRAZIL', 'BRUNEI', 'BULGARIA', 'BURKINA FASO', 'BURUNDI', 'CAMBODIA', 'CAMEROON',
    'CANADA', 'CHAD', 'CHILE', 'CHINA', 'COLOMBIA', 'COMOROS', 'CONGO', 'COSTA RICA', 'CROATIA', 'CUBA',
    'CYPRUS', 'CZECHIA', 'DENMARK', 'DJIBOUTI', 'DOMINICA', 'DOMINICAN REPUBLIC', 'ECUADOR', 'EGYPT', 'EL SALVADOR',
    'ESTONIA', 'ETHIOPIA', 'FIJI', 'FINLAND', 'FRANCE', 'GABON', 'GAMBIA', 'GEORGIA',
    'GERMANY', 'GHANA', 'GREECE', 'GRENADA', 'GUATEMALA', 'GUINEA', 'GUYANA', 'HAITI', 'HONDURAS', 'HUNGARY',
    'ICELAND', 'INDIA', 'INDONESIA', 'IRAN', 'IRAQ', 'IRELAND', 'ISRAEL', 'ITALY', 'JAMAICA', 'JAPAN',
    'JORDAN', 'KAZAKHSTAN', 'KENYA', 'KIRIBATI', 'NORTH KOREA', 'SOUTH KOREA', 'KUWAIT', 'KYRGYZSTAN', 'LAOS', 'LATVIA',
    'LEBANON', 'LESOTHO', 'LIBERIA', 'LIBYA', 'LITHUANIA', 'LUXEMBOURG', 'MADAGASCAR', 'MALAWI', 'MALAYSIA',
    'MALDIVES', 'MALI', 'MALTA', 'MEXICO', 'MOLDOVA', 'MONACO', 'MONGOLIA', 'MONTENEGRO', 'MOROCCO', 'MOZAMBIQUE',
    'MYANMAR', 'NAMIBIA', 'NEPAL', 'NETHERLANDS', 'NEW ZEALAND', 'NICARAGUA', 'NIGER', 'NIGERIA', 'NORWAY',
    'OMAN', 'PAKISTAN', 'PALESTINE', 'PANAMA', 'PARAGUAY', 'PERU', 'PHILIPPINES', 'POLAND', 'PORTUGAL', 'QATAR',
    'ROMANIA', 'RUSSIA', 'RWANDA', 'SAUDI ARABIA', 'SENEGAL', 'SERBIA', 'SEYCHELLES', 'SIERRA LEONE', 'SINGAPORE', 'SLOVAKIA',
    'SLOVENIA', 'SOMALIA', 'SOUTH AFRICA', 'SPAIN', 'SRI LANKA', 'SUDAN', 'SURINAME', 'SWEDEN', 'SWITZERLAND', 'SYRIA',
    'TAIWAN', 'TAJIKISTAN', 'TANZANIA', 'THAILAND', 'TOGO', 'TONGA', 'TUNISIA', 'TURKEY', 'TURKMENISTAN', 'TUVALU',
    'UGANDA', 'UKRAINE', 'UAE', 'UNITED KINGDOM', 'UNITED STATES', 'URUGUAY', 'UZBEKISTAN', 'VANUATU', 'VENEZUELA',
    'VIETNAM', 'YEMEN', 'ZAMBIA', 'ZIMBABWE', 'GLOBAL'
  ];

  const languages = [
    'Afrikaans', 'Albanian', 'Amharic', 'Arabic', 'Armenian', 'Assamese', 'Aymara', 'Azerbaijani',
    'Bambara', 'Basque', 'Belarusian', 'Bengali', 'Bhojpuri', 'Bosnian', 'Bulgarian', 'Catalan',
    'Cebuano', 'Chichewa', 'Chinese (Simplified)', 'Chinese (Traditional)', 'Corsican', 'Croatian',
    'Czech', 'Danish', 'Dhivehi', 'Dogri', 'Dutch', 'English', 'Esperanto', 'Estonian', 'Ewe',
    'Filipino', 'Finnish', 'French', 'Frisian', 'Galician', 'Georgian', 'German',
    'Greek', 'Guarani', 'Gujarati', 'Haitian Creole', 'Hausa', 'Hawaiian', 'Hebrew', 'Hindi',
    'Hmong', 'Hungarian', 'Icelandic', 'Igbo', 'Ilocano', 'Indonesian', 'Irish', 'Italian',
    'Japanese', 'Javanese', 'Kannada', 'Kazakh', 'Khmer', 'Kinyarwanda', 'Konkani', 'Korean',
    'Krio', 'Kurdish', 'Kyrgyz', 'Lao', 'Latin', 'Latvian',
    'Lingala', 'Lithuanian', 'Luganda', 'Luxembourgish', 'Macedonian', 'Maithili', 'Malagasy',
    'Malay', 'Malayalam', 'Maltese', 'Maori', 'Marathi', 'Meiteilon', 'Mizo',
    'Mongolian', 'Myanmar (Burmese)', 'Nepali', 'Norwegian', 'Odia', 'Oromo',
    'Pashto', 'Persian', 'Polish', 'Portuguese', 'Punjabi', 'Quechua', 'Romanian', 'Russian',
    'Samoan', 'Sanskrit', 'Scots Gaelic', 'Sepedi', 'Serbian', 'Sesotho', 'Shona', 'Sindhi',
    'Sinhala', 'Slovak', 'Slovenian', 'Somali', 'Spanish', 'Sundanese', 'Swahili', 'Swedish',
    'Tajik', 'Tamil', 'Tatar', 'Telugu', 'Thai', 'Tigrinya', 'Tsonga', 'Turkish', 'Turkmen',
    'Twi', 'Ukrainian', 'Urdu', 'Uyghur', 'Uzbek', 'Vietnamese', 'Welsh', 'Xhosa', 'Yiddish',
    'Yoruba', 'Zulu'
  ];

  return (
    <div className="min-h-screen bg-[#02040a] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Globe Background */}
      <div
        className="fixed inset-0 z-0 opacity-40 blur-[1px]"
        style={{
          backgroundImage: 'url("/images/nasa.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(20%) contrast(110%) brightness(0.6)'
        }}
      />
      {/* Gradient Overlays */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black via-transparent to-black" />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_50%,rgba(0,180,216,0.1),transparent_70%)]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel w-full max-w-lg p-8 relative z-10 overflow-hidden"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-cyber-blue/20 rounded-2xl glass-pill mb-4 glow">
            <Cpu className="w-10 h-10 text-cyber-blue" />
          </div>
          <h1 className="text-2xl font-bold tracking-wider text-white">INITIALIZE AI ENGINE</h1>
          <p className="text-sm text-gray-400 mt-2 text-center">
            Select your operational region and primary language. The system will load the specific threat intelligence model for this sector.
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-mono text-cyber-blue flex items-center gap-2">
              <Globe className="w-4 h-4" /> Operational Country
            </label>
            <input
              list="country-list"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              placeholder="Type or select a country..."
              className="w-full bg-black/40 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50"
            />
            <datalist id="country-list">
              {COUNTRIES.map(country => (
                <option key={country} value={country} />
              ))}
            </datalist>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-mono text-cyber-purple flex items-center gap-2">
              <Languages className="w-4 h-4" /> Primary Threat Language
            </label>
            <input
              list="language-list"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              placeholder="Type or select a language..."
              className="w-full bg-black/40 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyber-purple/50 focus:ring-1 focus:ring-cyber-purple/50"
            />
            <datalist id="language-list">
              {languages.map(lang => (
                <option key={lang} value={lang} />
              ))}
            </datalist>
          </div>

          <button
            onClick={handleModelInitialize}
            disabled={isLoading}
            className={`w-full relative py-4 mt-4 rounded-lg font-bold tracking-widest uppercase transition-all overflow-hidden border border-emerald-500/30
              ${isLoading ? 'bg-emerald-500/20 text-emerald-300 cursor-wait' : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]'}`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-5 h-5 animate-pulse" />
                Deploying Regional Intelligence...
              </span>
            ) : (
              'Boot Trust Engine'
            )}

            {isLoading && (
              <motion.div
                className="absolute left-0 bottom-0 h-1 bg-emerald-500"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
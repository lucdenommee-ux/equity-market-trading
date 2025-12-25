'use client';

import { useState, useEffect } from 'react';
import { Languages } from 'lucide-react';

interface Subtitle {
  original: string;
  spanish: string;
  english: string;
  timestamp: number;
}

const mockSubtitles: string[] = [
  "Le marché est en hausse aujourd'hui",
  "Les actions technologiques explosent",
  "Bitcoin atteint de nouveaux sommets",
  "Le RSI indique une surachat",
  "C'est le moment parfait pour entrer",
  "Attention à la correction potentielle",
  "Les volumes sont impressionnants",
  "Nous sommes dans une tendance haussière"
];

const translations: Record<string, { spanish: string; english: string }> = {
  "Le marché est en hausse aujourd'hui": {
    spanish: "El mercado está subiendo hoy",
    english: "The market is rising today"
  },
  "Les actions technologiques explosent": {
    spanish: "Las acciones tecnológicas explotan",
    english: "Tech stocks are exploding"
  },
  "Bitcoin atteint de nouveaux sommets": {
    spanish: "Bitcoin alcanza nuevos máximos",
    english: "Bitcoin reaches new highs"
  },
  "Le RSI indique une surachat": {
    spanish: "El RSI indica sobrecompra",
    english: "RSI indicates overbought"
  },
  "C'est le moment parfait pour entrer": {
    spanish: "Es el momento perfecto para entrar",
    english: "It's the perfect time to enter"
  },
  "Attention à la correction potentielle": {
    spanish: "Cuidado con la corrección potencial",
    english: "Watch out for potential correction"
  },
  "Les volumes sont impressionnants": {
    spanish: "Los volúmenes son impresionantes",
    english: "Volumes are impressive"
  },
  "Nous sommes dans une tendance haussière": {
    spanish: "Estamos en una tendencia alcista",
    english: "We're in a bullish trend"
  }
};

export default function SubtitleOverlay() {
  const [currentSubtitle, setCurrentSubtitle] = useState<Subtitle | null>(null);
  const [showLanguages, setShowLanguages] = useState({
    french: true,
    spanish: true,
    english: true
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const randomText = mockSubtitles[Math.floor(Math.random() * mockSubtitles.length)];
      const translation = translations[randomText];

      setCurrentSubtitle({
        original: randomText,
        spanish: translation.spanish,
        english: translation.english,
        timestamp: Date.now()
      });

      setTimeout(() => {
        setCurrentSubtitle(null);
      }, 4000);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="absolute top-20 right-4 bg-black/50 backdrop-blur-md rounded-lg p-3 border border-purple-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Languages className="w-4 h-4 text-purple-400" />
          <span className="text-white text-sm font-bold">Subtitles</span>
        </div>
        <div className="space-y-1">
          <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
            <input
              type="checkbox"
              checked={showLanguages.french}
              onChange={(e) => setShowLanguages({ ...showLanguages, french: e.target.checked })}
              className="rounded"
            />
            🇫🇷 Français
          </label>
          <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
            <input
              type="checkbox"
              checked={showLanguages.spanish}
              onChange={(e) => setShowLanguages({ ...showLanguages, spanish: e.target.checked })}
              className="rounded"
            />
            🇪🇸 Español
          </label>
          <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
            <input
              type="checkbox"
              checked={showLanguages.english}
              onChange={(e) => setShowLanguages({ ...showLanguages, english: e.target.checked })}
              className="rounded"
            />
            🇬🇧 English
          </label>
        </div>
      </div>

      {currentSubtitle && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 max-w-4xl w-full px-4">
          <div className="bg-black/80 backdrop-blur-xl rounded-lg p-6 border border-gradient-to-r from-blue-500/30 to-purple-500/30 space-y-3 animate-fade-in">
            {showLanguages.french && (
              <div className="text-center">
                <div className="text-xs text-blue-400 mb-1">🇫🇷 Français (Original)</div>
                <div className="text-lg text-white font-medium">{currentSubtitle.original}</div>
              </div>
            )}
            {showLanguages.spanish && (
              <div className="text-center">
                <div className="text-xs text-yellow-400 mb-1">🇪🇸 Español</div>
                <div className="text-lg text-gray-300">{currentSubtitle.spanish}</div>
              </div>
            )}
            {showLanguages.english && (
              <div className="text-center">
                <div className="text-xs text-green-400 mb-1">🇬🇧 English</div>
                <div className="text-lg text-gray-300">{currentSubtitle.english}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

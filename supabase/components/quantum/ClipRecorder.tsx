'use client';

import { useState, useEffect } from 'react';
import { Video, Download, Share2, Check } from 'lucide-react';

interface Clip {
  id: string;
  duration: number;
  timestamp: Date;
  exported: boolean;
  ipfsHash?: string;
}

export default function ClipRecorder({ isRecording }: { isRecording: boolean }) {
  const [clips, setClips] = useState<Clip[]>([]);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      const shouldCreateClip = Math.random() > 0.7;

      if (shouldCreateClip) {
        const newClip: Clip = {
          id: Math.random().toString(36).substring(7),
          duration: 10,
          timestamp: new Date(),
          exported: false,
          ipfsHash: `Qm${Math.random().toString(36).substring(2, 15)}`
        };

        setClips(prev => [newClip, ...prev].slice(0, 5));

        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);

        setTimeout(() => {
          setClips(prev =>
            prev.map(clip =>
              clip.id === newClip.id ? { ...clip, exported: true } : clip
            )
          );
        }, 2000);
      }

      setRecordingProgress(prev => (prev + 1) % 10);
    }, 15000);

    return () => clearInterval(interval);
  }, [isRecording]);

  const downloadClip = (clip: Clip) => {
    const notification = document.createElement('div');
    notification.textContent = `Clip ${clip.id} downloaded!`;
    notification.className = 'fixed top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg z-50';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  };

  return (
    <>
      {showNotification && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-6 rounded-xl shadow-2xl z-50 animate-bounce">
          <div className="flex items-center gap-3">
            <Video className="w-6 h-6" />
            <div>
              <div className="font-bold text-lg">Clip Auto-Created!</div>
              <div className="text-sm opacity-90">Exporting to TikTok...</div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed top-1/2 -translate-y-1/2 left-4 bg-black/80 backdrop-blur-xl rounded-xl border border-pink-500/30 p-4 w-64">
        <div className="flex items-center gap-2 mb-4">
          <Video className="w-5 h-5 text-pink-400" />
          <h3 className="font-bold text-white">Auto Clips</h3>
        </div>

        {isRecording && (
          <div className="mb-4 p-3 bg-pink-500/10 border border-pink-500/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
              <span className="text-pink-400 text-sm font-medium">Recording...</span>
            </div>
            <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-500"
                style={{ width: `${(recordingProgress / 10) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-pink-500/50 scrollbar-track-transparent">
          {clips.length === 0 && (
            <div className="text-gray-500 text-sm text-center py-4">
              Start streaming to create clips
            </div>
          )}

          {clips.map((clip) => (
            <div
              key={clip.id}
              className="p-3 bg-gray-900/50 rounded-lg border border-gray-700 hover:border-pink-500/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium text-sm">Clip #{clip.id}</span>
                {clip.exported && (
                  <div className="flex items-center gap-1 text-green-400 text-xs">
                    <Check className="w-3 h-3" />
                    Exported
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-400 mb-2">
                {clip.timestamp.toLocaleTimeString()}
              </div>

              {clip.ipfsHash && (
                <div className="text-xs text-purple-400 mb-2 font-mono truncate">
                  IPFS: {clip.ipfsHash}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => downloadClip(clip)}
                  className="flex-1 py-1 px-2 bg-blue-500/20 border border-blue-500 text-blue-400 rounded text-xs hover:bg-blue-500/40 transition-all flex items-center justify-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  Download
                </button>
                <button
                  className="flex-1 py-1 px-2 bg-pink-500/20 border border-pink-500 text-pink-400 rounded text-xs hover:bg-pink-500/40 transition-all flex items-center justify-center gap-1"
                >
                  <Share2 className="w-3 h-3" />
                  TikTok
                </button>
              </div>
            </div>
          ))}
        </div>

        {clips.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            <div className="text-xs text-gray-400 text-center">
              {clips.length} clip{clips.length > 1 ? 's' : ''} created
            </div>
          </div>
        )}
      </div>
    </>
  );
}

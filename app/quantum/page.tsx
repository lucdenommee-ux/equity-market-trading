'use client';

import { useState, useEffect, useRef } from 'react';
import { Volume2, Video, MessageSquare, TrendingUp, TrendingDown, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';

const StockOverlay = dynamic(() => import('@/components/quantum/StockOverlay'), { ssr: false });
const ChatPanel = dynamic(() => import('@/components/quantum/ChatPanel'), { ssr: false });
const SubtitleOverlay = dynamic(() => import('@/components/quantum/SubtitleOverlay'), { ssr: false });
const AudioVisualizer = dynamic(() => import('@/components/quantum/AudioVisualizer'), { ssr: false });
const ClipRecorder = dynamic(() => import('@/components/quantum/ClipRecorder'), { ssr: false });

export default function QuantumEquityLive() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [neuralPoints, setNeuralPoints] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [detectedKeyword, setDetectedKeyword] = useState<'bull' | 'bear' | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const startStreaming = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      const audioContext = new AudioContext();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(mediaStream);

      analyser.fftSize = 256;
      source.connect(analyser);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;

      setIsStreaming(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateAudioLevel = () => {
        if (analyserRef.current) {
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setAudioLevel(average / 255);
          requestAnimationFrame(updateAudioLevel);
        }
      };
      updateAudioLevel();

    } catch (error) {
      console.error('Error accessing media devices:', error);
    }
  };

  const stopStreaming = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setStream(null);
    setIsStreaming(false);
  };

  useEffect(() => {
    return () => {
      stopStreaming();
    };
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {!isStreaming && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900/50 via-blue-900/50 to-green-900/50 backdrop-blur-sm">
          <div className="text-center space-y-6">
            <h1 className="text-6xl font-bold text-white mb-4">
              Quantum Equity Live
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Where your voice moves markets
            </p>
            <button
              onClick={startStreaming}
              className="px-12 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white text-xl font-bold rounded-full hover:scale-110 transition-transform duration-300 flex items-center gap-3 mx-auto"
            >
              <Video className="w-6 h-6" />
              Start Streaming
            </button>
          </div>
        </div>
      )}

      {isStreaming && (
        <>
          <StockOverlay audioLevel={audioLevel} keyword={detectedKeyword} />

          <SubtitleOverlay />

          <AudioVisualizer audioLevel={audioLevel} />

          <ClipRecorder isRecording={isStreaming} />

          <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md rounded-lg p-4 border border-green-500/30">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-yellow-400" />
              <div>
                <div className="text-sm text-gray-400">$NEURAL Points</div>
                <div className="text-2xl font-bold text-white">{neuralPoints.toLocaleString()}</div>
              </div>
            </div>
          </div>

          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md rounded-lg p-3 border border-red-500/30">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-white font-bold">LIVE</span>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 flex gap-3">
            <button
              onClick={() => {
                setDetectedKeyword('bull');
                setTimeout(() => setDetectedKeyword(null), 2000);
              }}
              className="px-6 py-3 bg-green-500/20 border border-green-500 text-green-400 font-bold rounded-lg hover:bg-green-500/40 transition-all"
            >
              <TrendingUp className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                setDetectedKeyword('bear');
                setTimeout(() => setDetectedKeyword(null), 2000);
              }}
              className="px-6 py-3 bg-red-500/20 border border-red-500 text-red-400 font-bold rounded-lg hover:bg-red-500/40 transition-all"
            >
              <TrendingDown className="w-5 h-5" />
            </button>
            <button
              onClick={stopStreaming}
              className="px-6 py-3 bg-red-500/20 border border-red-500 text-red-400 font-bold rounded-lg hover:bg-red-500/40 transition-all"
            >
              Stop Stream
            </button>
          </div>

          <ChatPanel
            onPointsChange={(delta) => setNeuralPoints(prev => prev + delta)}
          />
        </>
      )}
    </div>
  );
}

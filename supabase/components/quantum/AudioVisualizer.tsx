'use client';

import { useEffect, useRef } from 'react';
import { Volume2 } from 'lucide-react';

export default function AudioVisualizer({ audioLevel }: { audioLevel: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 300;
    canvas.height = 100;

    const bars = 20;
    const barWidth = canvas.width / bars;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < bars; i++) {
        const barHeight = (Math.random() * 0.3 + audioLevel * 0.7) * canvas.height;
        const x = i * barWidth;
        const y = canvas.height - barHeight;

        const gradient = ctx.createLinearGradient(0, y, 0, canvas.height);
        gradient.addColorStop(0, `hsl(${180 + audioLevel * 180}, 70%, 50%)`);
        gradient.addColorStop(1, `hsl(${240 + audioLevel * 120}, 70%, 30%)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth - 2, barHeight);
      }

      requestAnimationFrame(draw);
    };

    draw();
  }, [audioLevel]);

  return (
    <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md rounded-lg p-4 border border-cyan-500/30">
      <div className="flex items-center gap-3">
        <Volume2
          className="w-6 h-6 text-cyan-400"
          style={{
            transform: `scale(${1 + audioLevel * 0.5})`,
            transition: 'transform 0.1s'
          }}
        />
        <canvas ref={canvasRef} className="rounded" />
        <div className="text-white font-bold text-lg">
          {Math.round(audioLevel * 100)}%
        </div>
      </div>
    </div>
  );
}

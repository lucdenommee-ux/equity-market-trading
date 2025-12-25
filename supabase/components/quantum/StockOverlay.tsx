'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface StockData {
  symbol: string;
  price: number;
  change: number;
  points: THREE.Vector3[];
  color: string;
}

function AnimatedStockLine({
  points,
  color,
  audioLevel,
  keyword
}: {
  points: THREE.Vector3[];
  color: string;
  audioLevel: number;
  keyword: 'bull' | 'bear' | null;
}) {
  const lineRef = useRef<any>();
  const [localPoints, setLocalPoints] = useState(points);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2 + audioLevel * 2;
      lineRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  useEffect(() => {
    const newPoints = [...localPoints];
    const lastPoint = newPoints[newPoints.length - 1];

    let movement = (Math.random() - 0.5) * 0.5;

    if (audioLevel > 0.3) {
      movement += audioLevel * 2;
    }

    if (keyword === 'bull') {
      movement += 2;
    } else if (keyword === 'bear') {
      movement -= 2;
    }

    newPoints.push(
      new THREE.Vector3(
        lastPoint.x + 0.5,
        lastPoint.y + movement,
        lastPoint.z
      )
    );

    if (newPoints.length > 50) {
      newPoints.shift();
    }

    setLocalPoints(newPoints);
  }, [audioLevel, keyword]);

  return (
    <group ref={lineRef}>
      <Line
        points={localPoints}
        color={keyword === 'bull' ? '#22c55e' : keyword === 'bear' ? '#ef4444' : color}
        lineWidth={3}
      />
    </group>
  );
}

function StockLabel({
  position,
  symbol,
  price,
  change
}: {
  position: [number, number, number];
  symbol: string;
  price: number;
  change: number;
}) {
  return (
    <group position={position}>
      <Text
        position={[0, 0.5, 0]}
        fontSize={0.8}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
      >
        {symbol}
      </Text>
      <Text
        position={[0, -0.3, 0]}
        fontSize={0.5}
        color={change >= 0 ? '#22c55e' : '#ef4444'}
        anchorX="center"
        anchorY="middle"
      >
        ${price.toFixed(2)}
      </Text>
      <Text
        position={[0, -0.8, 0]}
        fontSize={0.4}
        color={change >= 0 ? '#22c55e' : '#ef4444'}
        anchorX="center"
        anchorY="middle"
      >
        {change >= 0 ? '+' : ''}{change.toFixed(2)}%
      </Text>
    </group>
  );
}

function Scene({ audioLevel, keyword }: { audioLevel: number; keyword: 'bull' | 'bear' | null }) {
  const [stocks, setStocks] = useState<StockData[]>([
    {
      symbol: 'AAPL',
      price: 182.45,
      change: 2.34,
      points: Array.from({ length: 20 }, (_, i) =>
        new THREE.Vector3(i * 0.5 - 5, Math.random() * 2 - 1, -5)
      ),
      color: '#3b82f6'
    },
    {
      symbol: 'BTC',
      price: 42150.32,
      change: -1.23,
      points: Array.from({ length: 20 }, (_, i) =>
        new THREE.Vector3(i * 0.5 - 5, Math.random() * 2 - 1, 0)
      ),
      color: '#f59e0b'
    },
    {
      symbol: 'TSLA',
      price: 245.67,
      change: 5.67,
      points: Array.from({ length: 20 }, (_, i) =>
        new THREE.Vector3(i * 0.5 - 5, Math.random() * 2 - 1, 5)
      ),
      color: '#8b5cf6'
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() - 0.5) * 5,
        change: stock.change + (Math.random() - 0.5) * 0.5
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />

      {stocks.map((stock, index) => (
        <group key={stock.symbol}>
          <AnimatedStockLine
            points={stock.points}
            color={stock.color}
            audioLevel={audioLevel}
            keyword={keyword}
          />
          <StockLabel
            position={[-8, index * 3 - 3, stock.points[0].z]}
            symbol={stock.symbol}
            price={stock.price}
            change={stock.change}
          />
        </group>
      ))}

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

export default function StockOverlay({
  audioLevel,
  keyword
}: {
  audioLevel: number;
  keyword: 'bull' | 'bear' | null;
}) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <Scene audioLevel={audioLevel} keyword={keyword} />
      </Canvas>
    </div>
  );
}

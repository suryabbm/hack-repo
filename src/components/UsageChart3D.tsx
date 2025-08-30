import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import * as THREE from 'three';

// Sample usage data for the past 7 days
const usageData = [
  { day: 'Mon', miles: 45, hours: 2.5 },
  { day: 'Tue', miles: 32, hours: 1.8 },
  { day: 'Wed', miles: 68, hours: 3.2 },
  { day: 'Thu', miles: 41, hours: 2.1 },
  { day: 'Fri', miles: 55, hours: 2.8 },
  { day: 'Sat', miles: 78, hours: 4.1 },
  { day: 'Sun', miles: 23, hours: 1.2 },
];

interface BarProps {
  position: [number, number, number];
  height: number;
  color: string;
  day: string;
  miles: number;
}

function AnimatedBar({ position, height, color, day, miles }: BarProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, height / 2, 0]}>
        <boxGeometry args={[0.8, height, 0.8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Text
        position={[0, -0.5, 0]}
        fontSize={0.3}
        color="#374151"
        anchorX="center"
        anchorY="middle"
      >
        {day}
      </Text>
      <Text
        position={[0, height + 0.5, 0]}
        fontSize={0.2}
        color="#6B7280"
        anchorX="center"
        anchorY="middle"
      >
        {miles}mi
      </Text>
    </group>
  );
}

function Chart3D() {
  const bars = useMemo(() => {
    const maxMiles = Math.max(...usageData.map(d => d.miles));
    
    return usageData.map((data, index) => ({
      position: [(index - 3) * 1.5, 0, 0] as [number, number, number],
      height: (data.miles / maxMiles) * 3,
      color: `hsl(${217 + index * 10}, 91%, ${45 + index * 5}%)`,
      day: data.day,
      miles: data.miles,
    }));
  }, []);

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      {bars.map((bar, index) => (
        <AnimatedBar key={index} {...bar} />
      ))}
      
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={15}
      />
    </>
  );
}

export default function UsageChart3D() {
  return (
    <Card className="automotive-card col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="gradient-text">Weekly Usage Analytics</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-96 w-full">
          <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
            <Chart3D />
          </Canvas>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          Interactive 3D chart showing daily mileage. Drag to rotate, scroll to zoom.
        </div>
      </CardContent>
    </Card>
  );
}
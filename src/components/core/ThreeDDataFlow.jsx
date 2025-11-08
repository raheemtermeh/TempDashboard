import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

// کامپوننت نمایش نقطه بحرانی با متن (Data Node)
const CriticalNode = ({ position, color, label, count }) => {
  const mesh = useRef();
  
  // افکت چشمک‌زن و تغییر اندازه بر اساس شدت
  useFrame((state) => {
    if (mesh.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.1;
      mesh.current.scale.setScalar(0.2 * pulse); // مقیاس پایه
    }
  });

  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={3} 
        transparent
        opacity={0.8}
      />
      {/* نمایش متن در فضای 3D (HUD-like) */}
      <Html distanceFactor={10}>
        <div className="bg-gray-900/70 backdrop-blur-sm p-1 rounded-md border border-red-500 text-xs text-white neon-text whitespace-nowrap" style={{ '--neon-color': color }}>
          {label}: <span className="font-bold">{count.toLocaleString()}</span>
        </div>
      </Html>
    </mesh>
  );
};


const ThreeDDataFlow = ({ mockLeaks }) => {
  // Mock Data: تبدیل لیک‌ها به مختصات فضایی
    const nodeData = mockLeaks.map((leak, index) => ({
    ...leak,
    position: [
      (index % 3) * 2 - 2,
      Math.random() * 2,
      Math.floor(index / 3) * 2 - 2,
    ],
    color: leak.color || "#ff0000",
  }));

  return (
    <div className="h-96 w-full rounded-2xl dark-neumorphic-in bg-gray-900/50 relative">
      <Canvas camera={{ position: [0, 5, 8], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {/* شبکه پایه (Matrix Grid) */}
        <gridHelper args={[15, 15, '#00ffff', '#00ffff']} position={[0, -1, 0]} />

        {/* نمایش Nodeهای بحرانی (لیک‌ها) */}
        {nodeData.map((node) => (
          <CriticalNode 
            key={node.id} 
            position={node.position} 
            color={node.color} 
            label={node.type} 
            count={node.count} 
          />
        ))}

        <OrbitControls enableZoom={false} enablePan={false} autoRotate speed={0.5} />
      </Canvas>
      <div className="absolute top-4 left-4 text-sm font-mono text-cyan-400 neon-text">
          // LIVE DATA MATRIX VISUALIZATION
      </div>
    </div>
  );
};

export default ThreeDDataFlow;
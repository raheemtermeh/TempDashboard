import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

// یک گوی نئونی متحرک که داده‌های حیاتی را نشان می‌دهد
const LeakingDataSphere = ({ color, count }) => {
  const mesh = useRef();
  
  // چرخش دائمی برای حس حرکت و زنده بودن
  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.005;
    }
  });

  // محاسبه اندازه بر اساس تعداد لیک‌ها (برای حس بصری اضطرار)
  const size = 0.5 + (count / 1000) * 0.8; // بزرگتر برای لیک‌های بیشتر

  return (
    <mesh ref={mesh} position={[0, 0, 0]} scale={[size, size, size]}>
      <sphereGeometry args={[1, 32, 32]} />
      {/* متریال نئونی با Emissive (نوردهی داخلی) */}
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={size * 2} // شدت نوردهی بر اساس اندازه
        roughness={0.1}
        metalness={0.9}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
};

// نمایش دهنده اصلی سه‌بعدی
const ThreeDVisualizer = ({ leaks }) => {
  return (
    <div className="h-96 w-full rounded-2xl dark-neumorphic-in bg-gray-900/50 relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {leaks.map((leak, index) => (
          <LeakingDataSphere 
            key={leak.id} 
            color={leak.color} 
            count={leak.count} 
            // توزیع در فضا برای جلوگیری از همپوشانی کامل
            position={[Math.cos(index) * 2, Math.sin(index) * 2, 0]}
          />
        ))}

        {/* کنترل چرخش توسط کاربر */}
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
      {/* متن نئونی روی Canvas */}
      <div className="absolute top-4 left-4 text-sm font-mono text-cyan-400 neon-text">
          // LEAK DATA FEED //
      </div>
    </div>
  );
};

export default ThreeDVisualizer;
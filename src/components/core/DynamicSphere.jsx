import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// تابع برای نرمالایز کردن عدد لیک به محدوده 0 تا 1 برای کنترل رفتار
const normalizeLeakCount = (count, maxCount = 1500) => {
  return Math.min(1, count / maxCount);
};

// تابع برای تعیین رنگ بر اساس سطح هشدار (Critical: Red -> Low: Cyan)
const getColorByAlertLevel = (normalizedValue) => {
  // از قرمز (1.0) به سمت آبی (0.0)
  const color = new THREE.Color();
  color.setHSL(0.6 * (1 - normalizedValue), 1, 0.5); // HSL: Hue, Saturation, Lightness
  return color;
};

// کامپوننت گوی داینامیک (جایگزین LeakDataSphere)
const DynamicSphere = ({ count, maxCount }) => {
  const mesh = useRef();
  const normalized = normalizeLeakCount(count, maxCount); // بین 0 تا 1
  const dynamicColor = getColorByAlertLevel(normalized).getHexString();

  // رفتار داینامیک
  useFrame((state, delta) => {
    if (mesh.current) {
      // 1. سرعت چرخش داینامیک
      const rotationSpeed = 0.005 + normalized * 0.05; // چرخش سریعتر در حالت Critical
      mesh.current.rotation.y += rotationSpeed;
      
      // 2. مقیاس داینامیک (اندازه شیء)
      const dynamicScale = 0.8 + normalized * 1.2; // مقیاس از 0.8 تا 2.0
      mesh.current.scale.set(dynamicScale, dynamicScale, dynamicScale);

      // 3. افکت "ضربان قلب" (Pulse)
      const pulse = 1 + Math.sin(state.clock.elapsedTime * (1 + normalized * 5)) * 0.05 * normalized;
      mesh.current.scale.multiplyScalar(pulse);
    }
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, normalized < 0.5 ? 1 : 2]} /> {/* تغییر شکل هندسی بر اساس سطح هشدار */}
      <meshStandardMaterial
        color={`#${dynamicColor}`}
        emissive={`#${dynamicColor}`}
        emissiveIntensity={1.5 + normalized * 3} // شدت نوردهی بیشتر در Critical
        roughness={0.1}
        metalness={0.9}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
};

// کانووس اصلی
const DynamicVisualizer = ({ totalLeaks, maxCount = 1500 }) => {
  return (
    <div className="h-96 w-full rounded-2xl dark-neumorphic-in bg-gray-900/50 relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <DynamicSphere count={totalLeaks} maxCount={maxCount} />

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
      <div className="absolute top-4 left-4 text-sm font-mono text-cyan-400 neon-text">
          // DATA VISUALIZATION - ALERT: {Math.round(normalizeLeakCount(totalLeaks, maxCount) * 100)}%
      </div>
    </div>
  );
};

export default DynamicVisualizer;
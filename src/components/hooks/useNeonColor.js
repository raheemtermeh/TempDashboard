import { useEffect, useRef } from 'react';

const colorMap = {
  cyan: '#0ff',
  red: '#f00',
  green: '#0f0',
  yellow: '#ff0',
};

// این هوک متغیر CSS --neon-color را برای یک المنت تنظیم می‌کند
export const useNeonColor = (color) => {
  const ref = useRef(null);
  const neonValue = colorMap[color] || colorMap['cyan']; // اگر رنگ تعریف نشده بود، سیان (Cyan) استفاده شود

  useEffect(() => {
    if (ref.current) {
      ref.current.style.setProperty('--neon-color', neonValue);
    }
  }, [color, neonValue]);

  return ref;
};
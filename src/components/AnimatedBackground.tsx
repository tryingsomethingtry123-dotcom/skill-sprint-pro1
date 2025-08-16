import { useEffect, useState } from "react";

interface FloatingShape {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  rotation: number;
}

export const AnimatedBackground = () => {
  const [shapes, setShapes] = useState<FloatingShape[]>([]);

  useEffect(() => {
    // Generate initial shapes
    const initialShapes: FloatingShape[] = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 60 + 40,
      speed: Math.random() * 0.5 + 0.2,
      opacity: Math.random() * 0.1 + 0.05,
      rotation: Math.random() * 360,
    }));

    setShapes(initialShapes);

    // Animate shapes
    const interval = setInterval(() => {
      setShapes(prev => 
        prev.map(shape => ({
          ...shape,
          y: shape.y <= -10 ? 110 : shape.y - shape.speed,
          rotation: shape.rotation + 0.5,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(shape => (
        <div
          key={shape.id}
          className="absolute rounded-full bg-gradient-to-br from-primary/20 to-brand-secondary/20 blur-sm"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            opacity: shape.opacity,
            transform: `rotate(${shape.rotation}deg)`,
            transition: 'transform 0.05s linear',
          }}
        />
      ))}
      
      {/* Additional static decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-accent/10 to-warning/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-brand-secondary/10 to-primary/10 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-md animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
  );
};
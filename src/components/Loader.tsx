import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          onComplete,
        });
      },
    });

    // Initial sphere animation
    tl.fromTo(
      sphereRef.current,
      { scale: 0, opacity: 0, rotate: 0 },
      { scale: 1, opacity: 1, rotate: 360, duration: 1.5, ease: 'power2.out' }
    )
    .to(sphereRef.current, {
      scale: 0.8,
      duration: 0.3,
      ease: 'power2.in',
    })
    .to(sphereRef.current, {
      scale: 1.1,
      duration: 0.3,
      ease: 'power2.out',
    })
    .to(sphereRef.current, {
      scale: 1,
      duration: 0.2,
    })
    .fromTo(
      textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .to({}, { duration: 0.8 }) // Pause
    .to([sphereRef.current, textRef.current], {
      y: -50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.in',
    });

    return () => {
      clearInterval(progressInterval);
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="loader-container flex flex-col items-center justify-center"
    >
      {/* Particle Background */}
      <div className="absolute inset-0 particles-bg" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      {/* Animated Sphere */}
      <div
        ref={sphereRef}
        className="relative w-32 h-32 mb-8"
      >
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary animate-pulse-glow" />
        
        {/* Inner sphere */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/40 backdrop-blur-sm neon-border">
          {/* Mountain/Peak shape */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full p-4"
          >
            <path
              d="M50 20 L80 80 L20 80 Z"
              fill="none"
              stroke="hsl(156, 100%, 50%)"
              strokeWidth="2"
              className="animate-flicker"
            />
            <path
              d="M50 35 L65 65 L35 65 Z"
              fill="hsl(156, 100%, 50%)"
              fillOpacity="0.3"
            />
          </svg>
        </div>
        
        {/* Orbiting particles */}
        <div className="absolute inset-0 animate-rotate-slow">
          <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-full h-full rounded-full bg-primary neon-glow" />
          </div>
        </div>
        <div className="absolute inset-0 animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '20s' }}>
          <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 -translate-x-1/2 translate-y-1/2">
            <div className="w-full h-full rounded-full bg-secondary" />
          </div>
        </div>
      </div>
      
      {/* Brand Text */}
      <div ref={textRef} className="text-center">
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-wider mb-2">
          <span className="text-foreground">PEAK</span>
          <span className="text-primary text-glow">FLOW</span>
        </h1>
        <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase">
          Innovations
        </p>
      </div>
      
      {/* Loading Bar */}
      <div className="mt-8 w-48">
        <div className="h-0.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out neon-glow"
            style={{ width: `${Math.min(loadingProgress, 100)}%` }}
          />
        </div>
        <p className="text-center text-muted-foreground text-xs mt-2 tracking-widest">
          {Math.min(Math.round(loadingProgress), 100)}%
        </p>
      </div>
    </div>
  );
}

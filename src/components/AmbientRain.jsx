import React, { useEffect, useRef } from 'react';
import { useFocusStore } from '../store/useFocusStore';

export default function AmbientRain() {
  const canvasRef = useRef(null);
  const ambientModeEnabled = useFocusStore(state => state.ambientModeEnabled);

  useEffect(() => {
    if (!ambientModeEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Raindrop parameters
    const drops = [];
    const maxDrops = 150;
    const speedMultiplier = 1.2;

    for (let i = 0; i < maxDrops; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        length: Math.random() * 20 + 10,
        speed: Math.random() * 8 + 4,
        opacity: Math.random() * 0.15 + 0.05
      });
    }

    // Splashes at the bottom
    const splashes = [];

    const draw = () => {
      // Clear with slight trailing opacity for motion blur
      ctx.fillStyle = 'rgba(11, 17, 32, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw cozy ambient neon vignette glows
      // Purple glow from top-left, Cyan glow from bottom-right
      const topGlow = ctx.createRadialGradient(
        0, 0, 0,
        0, 0, canvas.width * 0.8
      );
      topGlow.addColorStop(0, 'rgba(139, 92, 246, 0.06)'); // primary purple
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const bottomGlow = ctx.createRadialGradient(
        canvas.width, canvas.height, 0,
        canvas.width, canvas.height, canvas.width * 0.7
      );
      bottomGlow.addColorStop(0, 'rgba(6, 182, 212, 0.04)'); // accent cyan
      bottomGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Rain Drops
      ctx.strokeStyle = 'rgba(174, 207, 238, 0.2)';
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      drops.forEach(drop => {
        ctx.strokeStyle = `rgba(156, 163, 175, ${drop.opacity})`;
        ctx.beginPath();
        // Slanted rain (rain falling slightly to the left)
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 2, drop.y + drop.length);
        ctx.stroke();

        // Update position
        drop.y += drop.speed * speedMultiplier;
        drop.x -= 0.3; // drift left

        // Reset drop when off screen
        if (drop.y > canvas.height) {
          // Trigger a splash
          if (Math.random() > 0.4) {
            splashes.push({
              x: drop.x,
              y: canvas.height - 2,
              vx: Math.random() * 2 - 1,
              vy: Math.random() * -2 - 1,
              radius: Math.random() * 1.5 + 0.5,
              alpha: 0.6,
              decay: Math.random() * 0.04 + 0.02
            });
          }
          
          drop.x = Math.random() * (canvas.width + 100);
          drop.y = Math.random() * -100;
          drop.speed = Math.random() * 8 + 4;
        }
      });

      // Draw Splashes
      splashes.forEach((splash, index) => {
        ctx.strokeStyle = `rgba(148, 163, 184, ${splash.alpha})`;
        ctx.beginPath();
        ctx.arc(splash.x, splash.y, splash.radius, 0, Math.PI * 2);
        ctx.stroke();

        splash.x += splash.vx;
        splash.y += splash.vy;
        splash.vy += 0.1; // gravity
        splash.alpha -= splash.decay;

        if (splash.alpha <= 0) {
          splashes.splice(index, 1);
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [ambientModeEnabled]);

  if (!ambientModeEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

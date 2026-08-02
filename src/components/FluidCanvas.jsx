import React, { useEffect, useRef } from 'react';

const FluidCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles = [];
    const lastMouse = { x: null, y: null, time: null };

    class Particle {
      constructor(x, y, vx, vy, color) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.alpha = 0.45;
        this.size = Math.random() * 45 + 30; // large fluid blobs
        this.maxLife = Math.random() * 50 + 40; // survival duration
        this.life = this.maxLife;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Fluid drag
        this.vx *= 0.97;
        this.vy *= 0.97;

        // Slight upward drift
        this.vy -= 0.03;

        this.life--;
        this.alpha = (this.life / this.maxLife) * 0.45;
        this.size = (this.life / this.maxLife) * 45 + 15;
      }

      draw() {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size
        );

        const colorStr = this.color.replace('ALPHA', this.alpha.toFixed(3));
        const transparentColorStr = this.color.replace('ALPHA', '0');

        gradient.addColorStop(0, colorStr);
        gradient.addColorStop(1, transparentColorStr);

        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const now = performance.now();

      if (lastMouse.x !== null && lastMouse.y !== null && lastMouse.time !== null) {
        const dx = x - lastMouse.x;
        const dy = y - lastMouse.y;
        const dt = now - lastMouse.time;

        const distance = Math.sqrt(dx * dx + dy * dy);

        // Determine number of fluid particles to spawn based on mouse drag velocity
        const speed = dt > 0 ? (distance / dt) * 10 : 0;
        const numParticles = Math.min(Math.floor(speed / 1.5) + 1, 10);

        for (let i = 0; i < numParticles; i++) {
          // Spread particles along the movement line
          const ratio = i / numParticles;
          const px = lastMouse.x + dx * ratio;
          const py = lastMouse.y + dy * ratio;

          const vx = dx * 0.12 + (Math.random() * 2 - 1);
          const vy = dy * 0.12 + (Math.random() * 2 - 1);

          const r = Math.random();
          let color;
          if (r < 0.6) {
            color = 'rgba(210, 20, 58, ALPHA)'; // Crimson Red
          } else if (r < 0.85) {
            color = 'rgba(244, 63, 94, ALPHA)'; // Rose Pink
          } else {
            color = 'rgba(255, 248, 220, ALPHA)'; // Cream
          }

          particles.push(new Particle(px, py, vx, vy, color));
        }
      }

      lastMouse.x = x;
      lastMouse.y = y;
      lastMouse.time = now;
    };

    const handleMouseLeave = () => {
      lastMouse.x = null;
      lastMouse.y = null;
      lastMouse.time = null;
    };

    // Listen on parent element for wider capture scope
    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Use screen composite mode for glowing additive color blends
      ctx.globalCompositeOperation = 'screen';

      // Add slight ambient fluid swirls on idle
      if (Math.random() < 0.12 && particles.length < 80) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const vx = Math.random() * 0.4 - 0.2;
        const vy = Math.random() * 0.4 - 0.2;
        const color = Math.random() > 0.7
          ? 'rgba(255, 248, 220, ALPHA)' // Cream
          : 'rgba(210, 20, 58, ALPHA)'; // Red
        particles.push(new Particle(x, y, vx, vy, color));
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.life <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
    />
  );
};

export default FluidCanvas;

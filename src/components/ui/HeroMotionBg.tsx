import React, { useEffect, useRef } from 'react';

export default function HeroMotionBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Set of waves resembling technical topographic curves/motion fabric weaves
    const waves = [
      {
        y: height * 0.5,
        length: 0.003,
        amplitude: 45,
        speed: 0.008,
        color: 'rgba(201, 149, 106, 0.14)', // Warm Accent tint
        phase: 0,
      },
      {
        y: height * 0.55,
        length: 0.002,
        amplitude: 30,
        speed: 0.012,
        color: 'rgba(136, 133, 128, 0.08)', // Muted Slate-Gray tint
        phase: Math.PI / 4,
      },
      {
        y: height * 0.45,
        length: 0.004,
        amplitude: 25,
        speed: 0.005,
        color: 'rgba(26, 26, 24, 0.04)', // Light Dark tint
        phase: Math.PI / 2,
      },
    ];

    // Node grid resembling architectural structural alignment points
    const nodes: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    const nodeCount = 18;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.5 + 1,
      });
    }

    // Mouse interactive coordinates
    let mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      
      // Readjust waves to vertical center
      waves[0].y = height * 0.5;
      waves[1].y = height * 0.55;
      waves[2].y = height * 0.45;
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle technical blueprint-style radar-rings in the background
      ctx.strokeStyle = 'rgba(136, 133, 128, 0.03)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.5, height * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.5, height * 0.15, 0, Math.PI * 2);
      ctx.stroke();

      // Render flowing waves
      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.y);

        for (let x = 0; x < width; x++) {
          // Dynamic wave shape combined with multiple sine waves
          const yOffset = Math.sin(x * wave.length + wave.phase) * wave.amplitude * Math.cos(wave.phase * 0.3);
          ctx.lineTo(x, wave.y + yOffset);
        }

        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Increment phase for smooth continuous motion
        wave.phase += wave.speed;
      });

      // Update and draw structural alignment nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce boundaries
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Attract node to mouse if active
        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            node.x += dx * 0.01;
            node.y += dy * 0.01;
          }
        }

        // Draw structural lines connecting close nodes
        nodes.forEach((otherNode) => {
          if (node === otherNode) return;
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            // Higher opacity for closer connections
            ctx.strokeStyle = `rgba(201, 149, 106, ${0.06 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });

        // Draw node center point
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(136, 133, 128, 0.25)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
}

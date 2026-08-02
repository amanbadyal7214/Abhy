import React, { useEffect, useRef } from 'react';

const Brain3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = 500);
    let height = (canvas.height = 500);

    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

    // Node class for 3D coordinates
    class Node {
      constructor(x, y, z, color) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.baseX = x;
        this.baseY = y;
        this.baseZ = z;
        this.color = color || 'rgba(255, 248, 220, 0.8)';
        this.size = Math.random() * 2 + 1;
        this.pulsePhase = Math.random() * Math.PI * 2;
      }

      rotateY(angle) {
        const rad = angle;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const x1 = this.x * cos - this.z * sin;
        const z1 = this.z * cos + this.x * sin;
        this.x = x1;
        this.z = z1;
      }

      rotateX(angle) {
        const rad = angle;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const y1 = this.y * cos - this.z * sin;
        const z1 = this.z * cos + this.y * sin;
        this.y = y1;
        this.z = z1;
      }

      project(width, height, fov) {
        // Perspective projection
        const scale = fov / (fov + this.z + 200);
        return {
          x: width / 2 + this.x * scale,
          y: height / 2 + this.y * scale,
          scale: scale,
        };
      }
    }

    const generateBrainNodes = () => {
      const nodes = [];
      const numNodes = 120;
      // We will model the brain lobes as two main ellipsoids with connection paths
      for (let i = 0; i < numNodes; i++) {
        // Left Lobe / Right Lobe
        const isLeft = Math.random() > 0.5;
        const lobeOffset = isLeft ? -35 : 35;
        
        // Random point on ellipsoid
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        
        // Brain lobe parameters
        const rx = 55 + Math.random() * 15;
        const ry = 70 + Math.random() * 25;
        const rz = 50 + Math.random() * 15;

        let x = rx * Math.sin(phi) * Math.cos(theta) + lobeOffset;
        let y = ry * Math.sin(phi) * Math.sin(theta);
        let z = rz * Math.cos(phi);

        // Compress inside specific parts for brain folds
        if (Math.abs(y) > 40) {
          x *= 0.85;
          z *= 0.85;
        }

        // Color based on node side
        const color = isLeft 
          ? `rgba(255, 46, 99, ${Math.random() * 0.4 + 0.5})` // Red
          : `rgba(255, 248, 220, ${Math.random() * 0.4 + 0.5})`; // Cream

        nodes.push(new Node(x, y, z, color));
      }

      // Add center stem nodes
      for (let i = 0; i < 30; i++) {
        const y = Math.random() * 90 - 20; // lower part
        const x = (Math.random() * 10 - 5) - (y * 0.1);
        const z = Math.random() * 20 - 10;
        nodes.push(new Node(x, y + 40, z, 'rgba(255, 255, 255, 0.7)'));
      }

      return nodes;
    };

    const nodes = generateBrainNodes();
    let rotX = 0.005;
    let rotY = 0.008;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left - width / 2;
      mouse.targetY = e.clientY - rect.top - height / 2;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Interpolate mouse movements
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Adjust rotation speed depending on mouse activity
      let speedMultiplier = mouse.active ? 1.8 : 1.0;
      let currentRotY = rotY * speedMultiplier + (mouse.x * 0.00005);
      let currentRotX = rotX * speedMultiplier + (mouse.y * 0.00005);

      // Rotate nodes
      nodes.forEach((n) => {
        n.rotateY(currentRotY);
        n.rotateX(currentRotX);
      });

      // Sort nodes by depth for correct 3D rendering
      const projectedNodes = nodes.map((n) => {
        n.pulsePhase += 0.03;
        const projected = n.project(width, height, 320);
        return {
          node: n,
          proj: projected,
          z: n.z,
        };
      });

      projectedNodes.sort((a, b) => b.z - a.z);

      // Draw Connections (Neural Pathways)
      ctx.lineWidth = 0.6;
      for (let i = 0; i < projectedNodes.length; i++) {
        const a = projectedNodes[i];
        
        let connectionLimit = 3;
        let connections = 0;

        for (let j = i + 1; j < projectedNodes.length; j++) {
          if (connections >= connectionLimit) break;

          const b = projectedNodes[j];
          
          // 3D Distance check
          const dx = a.node.x - b.node.x;
          const dy = a.node.y - b.node.y;
          const dz = a.node.z - b.node.z;
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (distance < 55) {
            connections++;
            const alpha = (1 - distance / 55) * 0.18 * a.proj.scale;
            
            // Neon gradient connection color
            const grad = ctx.createLinearGradient(a.proj.x, a.proj.y, b.proj.x, b.proj.y);
            grad.addColorStop(0, a.node.color.replace(/[^,)]+\)$/, `${alpha})`));
            grad.addColorStop(1, b.node.color.replace(/[^,)]+\)$/, `${alpha})`));
            
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(a.proj.x, a.proj.y);
            ctx.lineTo(b.proj.x, b.proj.y);
            ctx.stroke();
          }
        }
      }

      // Draw Nodes
      projectedNodes.forEach(({ node, proj }) => {
        const sizePulse = Math.sin(node.pulsePhase) * 0.4 + 1.0;
        const size = node.size * proj.scale * sizePulse;
        
        if (size > 0.1) {
          // Glow effect
          ctx.shadowBlur = 10 * proj.scale;
          ctx.shadowColor = node.color;
          
          ctx.fillStyle = node.color;
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.shadowBlur = 0; // Reset shadow

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center w-full h-[500px]">
      {/* Background ambient neon flare behind brain */}
      <div className="absolute w-[200px] h-[200px] rounded-full bg-red-500/10 blur-[60px] pointer-events-none" />
      <div className="absolute w-[180px] h-[180px] rounded-full bg-[rgba(255,248,220,0.08)] blur-[50px] pointer-events-none translate-x-12 translate-y-12" />
      
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        className="w-full max-w-[500px] h-auto cursor-grab active:cursor-grabbing"
      />
    </div>
  );
};

export default Brain3D;

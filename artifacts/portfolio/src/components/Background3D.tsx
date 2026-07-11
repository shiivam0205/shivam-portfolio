import { useEffect, useRef } from "react";

export const Background3D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Stars
    const STAR_COUNT = 180;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random(),
      pz: 0,
    }));

    // Grid config
    const GRID_COLS = 14;
    const GRID_ROWS = 10;
    const FOV = 320;

    function project(x: number, y: number, z: number, w: number, h: number) {
      const scale = FOV / (FOV + z);
      return {
        sx: w / 2 + x * scale,
        sy: h / 2 + y * scale,
        scale,
      };
    }

    function draw() {
      const w = canvas!.width;
      const h = canvas!.height;
      t += 0.005;

      ctx!.clearRect(0, 0, w, h);

      // Deep space gradient base
      const bg = ctx!.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.8);
      bg.addColorStop(0, "rgba(10,4,30,1)");
      bg.addColorStop(0.5, "rgba(5,8,22,1)");
      bg.addColorStop(1, "rgba(2,4,12,1)");
      ctx!.fillStyle = bg;
      ctx!.fillRect(0, 0, w, h);

      // ─── Starfield ───────────────────────────────────────
      for (const s of stars) {
        s.pz = s.z;
        s.z -= 0.004;
        if (s.z <= 0) {
          s.x = Math.random() * 2 - 1;
          s.y = Math.random() * 2 - 1;
          s.z = 1;
          s.pz = 1;
        }
        const p = project(s.x * w * 0.6, s.y * h * 0.6, s.z * 400, w, h);
        const pp = project(s.x * w * 0.6, s.y * h * 0.6, s.pz * 400, w, h);
        const size = Math.max(0.4, (1 - s.z) * 2.5);
        const brightness = Math.min(1, (1 - s.z) * 1.8);
        const hue = s.x > 0 ? "0,229,255" : "124,58,237";
        ctx!.beginPath();
        ctx!.moveTo(pp.sx, pp.sy);
        ctx!.lineTo(p.sx, p.sy);
        ctx!.strokeStyle = `rgba(${hue},${brightness * 0.9})`;
        ctx!.lineWidth = size;
        ctx!.stroke();
      }

      // ─── Perspective grid (floor) ────────────────────────
      const gridY = h * 0.72;
      const gridDepth = 900;
      const gridSpread = w * 1.1;

      ctx!.save();

      // Horizontal lines
      for (let r = 0; r <= GRID_ROWS; r++) {
        const frac = r / GRID_ROWS;
        const perspective = Math.pow(frac, 2.2);
        const y = gridY + perspective * (h - gridY + 60);
        const xLeft = w / 2 - (gridSpread / 2) * frac;
        const xRight = w / 2 + (gridSpread / 2) * frac;
        const alpha = frac < 0.15 ? 0 : Math.min(0.3, frac * 0.35) * (0.5 + 0.5 * Math.sin(t * 2 + r * 0.4));
        const grad = ctx!.createLinearGradient(xLeft, y, xRight, y);
        grad.addColorStop(0, `rgba(0,229,255,0)`);
        grad.addColorStop(0.3, `rgba(0,229,255,${alpha})`);
        grad.addColorStop(0.5, `rgba(124,58,237,${alpha * 1.2})`);
        grad.addColorStop(0.7, `rgba(0,229,255,${alpha})`);
        grad.addColorStop(1, `rgba(0,229,255,0)`);
        ctx!.beginPath();
        ctx!.moveTo(xLeft, y);
        ctx!.lineTo(xRight, y);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = r === 0 ? 0 : 0.7;
        ctx!.stroke();
      }

      // Vertical lines (converging to vanishing point)
      const vp = { x: w / 2, y: gridY };
      for (let c = 0; c <= GRID_COLS; c++) {
        const frac = c / GRID_COLS;
        const xBase = w / 2 - gridSpread / 2 + frac * gridSpread;
        const alpha = 0.12 + 0.08 * Math.sin(t * 1.5 + c * 0.5);
        const grad = ctx!.createLinearGradient(vp.x, vp.y, xBase, h + 60);
        grad.addColorStop(0, `rgba(0,229,255,0)`);
        grad.addColorStop(0.3, `rgba(0,229,255,${alpha * 0.6})`);
        grad.addColorStop(1, `rgba(124,58,237,${alpha})`);
        ctx!.beginPath();
        ctx!.moveTo(vp.x, vp.y);
        ctx!.lineTo(xBase, h + 60);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      }
      ctx!.restore();

      // ─── Ambient glow orbs ───────────────────────────────
      const orbs = [
        { x: w * 0.18, y: h * 0.28, r: 220, color: "0,229,255", a: 0.055, phase: 0 },
        { x: w * 0.82, y: h * 0.22, r: 280, color: "124,58,237", a: 0.05, phase: 1.5 },
        { x: w * 0.5, y: h * 0.6, r: 180, color: "124,58,237", a: 0.035, phase: 3 },
      ];
      for (const orb of orbs) {
        const pulse = 1 + 0.12 * Math.sin(t + orb.phase);
        const g = ctx!.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r * pulse);
        g.addColorStop(0, `rgba(${orb.color},${orb.a})`);
        g.addColorStop(1, `rgba(${orb.color},0)`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(orb.x, orb.y, orb.r * pulse, 0, Math.PI * 2);
        ctx!.fill();
      }

      // ─── Floating hexagonal nodes ─────────────────────────
      const nodes = [
        { bx: w * 0.12, by: h * 0.18, amp: 14, speed: 0.7, phase: 0 },
        { bx: w * 0.88, by: h * 0.32, amp: 18, speed: 0.5, phase: 2 },
        { bx: w * 0.25, by: h * 0.72, amp: 10, speed: 0.9, phase: 4 },
        { bx: w * 0.75, by: h * 0.68, amp: 12, speed: 0.6, phase: 1 },
        { bx: w * 0.5, by: h * 0.14, amp: 16, speed: 0.4, phase: 3 },
      ];
      for (const n of nodes) {
        const nx = n.bx + Math.sin(t * n.speed + n.phase) * n.amp;
        const ny = n.by + Math.cos(t * n.speed * 0.8 + n.phase) * n.amp * 0.6;
        const pulse = 1 + 0.2 * Math.sin(t * 2 + n.phase);
        const size = 7 * pulse;
        ctx!.save();
        ctx!.translate(nx, ny);
        ctx!.rotate(t * 0.3 + n.phase);
        ctx!.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const px = Math.cos(angle) * size;
          const py = Math.sin(angle) * size;
          if (i === 0) ctx!.moveTo(px, py);
          else ctx!.lineTo(px, py);
        }
        ctx!.closePath();
        ctx!.strokeStyle = `rgba(0,229,255,${0.4 * pulse})`;
        ctx!.lineWidth = 1;
        ctx!.stroke();
        ctx!.fillStyle = `rgba(0,229,255,0.06)`;
        ctx!.fill();
        ctx!.restore();

        // connection lines between nearby nodes
        for (const n2 of nodes) {
          const n2x = n2.bx + Math.sin(t * n2.speed + n2.phase) * n2.amp;
          const n2y = n2.by + Math.cos(t * n2.speed * 0.8 + n2.phase) * n2.amp * 0.6;
          const dist = Math.hypot(n2x - nx, n2y - ny);
          if (dist < 320 && dist > 0) {
            const lineAlpha = (1 - dist / 320) * 0.1;
            ctx!.beginPath();
            ctx!.moveTo(nx, ny);
            ctx!.lineTo(n2x, n2y);
            ctx!.strokeStyle = `rgba(0,229,255,${lineAlpha})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }

      // ─── Scan line sweep ─────────────────────────────────
      const scanY = (Math.sin(t * 0.4) * 0.5 + 0.5) * h;
      const scanGrad = ctx!.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      scanGrad.addColorStop(0, "rgba(0,229,255,0)");
      scanGrad.addColorStop(0.5, "rgba(0,229,255,0.025)");
      scanGrad.addColorStop(1, "rgba(0,229,255,0)");
      ctx!.fillStyle = scanGrad;
      ctx!.fillRect(0, scanY - 60, w, 120);

      animId = requestAnimationFrame(draw);
    }

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, opacity: 1 }}
    />
  );
};

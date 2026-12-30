import { useEffect, useRef, useState } from 'react';
import { MousePointer2, Pause, Play, RotateCcw } from 'lucide-react';

type Point = { x: number; y: number };
type Particle = Point & { vx: number; vy: number; age: number; life: number; radius: number; hue: number };
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * A lightweight canvas-based field. A stable orbit gives the smoke a shape;
 * pointer/touch movement adds soft, drifting ink rather than blocking the UI.
 */
export default function MotionField({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const [gesture, setGesture] = useState('Move your cursor or drag with a finger');
  useEffect(() => {
    const canvas = canvasRef.current;
    const trail = trailRef.current;
    const stage = stageRef.current;
    if (!canvas || !trail || !stage) return;
    const context = canvas.getContext('2d', { alpha: true });
    const foreground = trail.getContext('2d', { alpha: true });
    if (!context || !foreground) return;
    let width = 1, height = 1, scale = 1, frame = 0, last = 0, time = 0;
    let visible = true;
    let particles: Particle[] = [];
    let pointer: Point | undefined;
    const pointers = new Map<number, Point>();
    let spread = 1;
    const sprites: HTMLCanvasElement[] = [];
    const colors = ['194,255,102', '145,219,87', '65,143,126', '228,255,174'];
    for (const color of colors) {
      const sprite = document.createElement('canvas');
      sprite.width = sprite.height = 128;
      const s = sprite.getContext('2d')!;
      const g = s.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba('+color+',.43)');
      g.addColorStop(.24, 'rgba('+color+',.22)');
      g.addColorStop(.58, 'rgba('+color+',.075)');
      g.addColorStop(1, 'rgba('+color+',0)');
      s.fillStyle = g;
      s.fillRect(0,0,128,128);
      sprites.push(sprite);
    }
    const clear = () => { particles = []; pointer = undefined; pointers.clear(); spread = 1; };
    resetRef.current = () => { clear(); time = 0; draw(0, false); };
    const resize = () => {
      const bounds = stage.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      scale = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      trail.width = canvas.width;
      trail.height = canvas.height;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      foreground.setTransform(scale, 0, 0, scale, 0, 0);
      clear();
      draw(0, false);
    };
    const emit = (x: number, y: number, count: number, force = 1) => {
      const max = width < 550 ? 94 : 150;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const speed = (.25 + Math.random() * .8) * force;
        particles.push({ x: x + (Math.random()-.5)*18, y: y + (Math.random()-.5)*18, vx: Math.cos(a)*speed, vy: Math.sin(a)*speed - .6, age: 0, life: 62 + Math.random()*42, radius: 30 + Math.random()*55, hue: Math.floor(Math.random()*sprites.length) });
      }
      if (particles.length > max) particles.splice(0, particles.length-max);
    };
    function draw(delta: number, animate: boolean) {
      context.clearRect(0,0,width,height);
      foreground.clearRect(0,0,width,height);
      const cx = width * .50, cy = height * .45;
      const radius = Math.min(width,height) * .36;
      // Fine luminous filaments and mist: not a video, the paths respond in real time.
      const dx = pointer ? clamp((pointer.x-cx)*.13,-42,42) : 0;
      const dy = pointer ? clamp((pointer.y-cy)*.13,-42,42) : 0;
      context.globalCompositeOperation = 'screen';
      for (let line = 0; line < 34; line++) {
        context.beginPath();
        const phase = time*.003 + line*.135;
        const offset = (line-16.5) * .014;
        for (let j = 0; j <= 150; j++) {
          const a = j/150*Math.PI*2;
          const wave = 1 + .18*Math.sin(3*a+phase) + .08*Math.cos(5*a-phase*1.4);
          const r = radius * wave * (1+offset) * spread;
          const x = cx + dx + Math.cos(a+phase*.22)*r + Math.sin(a*2+phase)*radius*.11;
          const y = cy + dy + Math.sin(a)*r*.87 + Math.cos(a*3+phase)*radius*.12;
          if (j === 0) context.moveTo(x,y); else context.lineTo(x,y);
        }
        context.closePath();
        context.strokeStyle = 'rgba(187,255,123,'+(line%5===0?.19:.075)+')';
        context.lineWidth = line%5===0?.8:.5;
        context.stroke();
      }
      // An extra band of soft sprites around the orbit creates a smoky haze.
      for (let i = 0; i < 21; i++) {
        const a = i/21*Math.PI*2 + time*.002;
        const r = radius * (1+.15*Math.sin(a*3+time*.004)) * spread;
        const size = radius*(.75 + .16*Math.sin(i*4+time*.004));
        context.globalAlpha = .49;
        context.drawImage(sprites[i%3],cx+dx+Math.cos(a)*r-size/2,cy+dy+Math.sin(a)*r*.84-size/2,size,size);
      }
      // Keep the ambient orbit behind the portrait, but let live smoke
      // pass in front so pointer and touch interactions remain visible.
      if (animate) {
        foreground.globalCompositeOperation = 'screen';
        for (const p of particles) {
          p.age += delta;
          const curl = Math.sin(p.x*.018 + p.y*.012 + time*.006);
          p.vx += curl*.027*delta;
          p.vy -= .006*delta;
          p.x += p.vx*delta;
          p.y += p.vy*delta;
          const progress = p.age/p.life;
          const size = p.radius*(.75+progress*1.55);
          foreground.globalAlpha = Math.max(0, Math.sin(Math.PI*progress)*.74);
          foreground.drawImage(sprites[p.hue],p.x-size/2,p.y-size/2,size,size);
        }
        particles = particles.filter(p=>p.age < p.life);
      }
      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
      foreground.globalAlpha = 1;
      foreground.globalCompositeOperation = 'source-over';
    }
    const loop = (now: number) => {
      const delta = last ? Math.min((now-last)/16.67,2) : 1;
      last = now;
      if (visible && !document.hidden) {
        time += delta;
        if (pointer && Math.random() > .5) emit(pointer.x,pointer.y,1);
        draw(delta,true);
      }
      frame = requestAnimationFrame(loop);
    };
    const local = (e: PointerEvent) => { const bounds = stage.getBoundingClientRect(); return {x:e.clientX-bounds.left,y:e.clientY-bounds.top}; };
    const move = (e: PointerEvent) => {
      if (!enabled) return;
      if (e.pointerType !== 'mouse' && !pointers.has(e.pointerId)) return;
      const p = local(e);
      if (pointers.has(e.pointerId)) pointers.set(e.pointerId,p);
      if (pointers.size >= 2) {
        const [a,b] = Array.from(pointers.values());
        spread = clamp(Math.hypot(a.x-b.x,a.y-b.y)/Math.min(width,height)*1.65+.65,.7,1.3);
        pointer = { x:(a.x+b.x)/2, y:(a.y+b.y)/2 };
      } else pointer = p;
      emit(pointer.x,pointer.y,3,1.2);
    };
    const down = (e: PointerEvent) => {
      if (!enabled) return;
      const p = local(e);
      pointers.set(e.pointerId,p);
      stage.setPointerCapture(e.pointerId);
      pointer = p; emit(p.x,p.y,12,1.7);
      setGesture(pointers.size > 1 ? 'Pinch to reshape the field' : 'Drag to create a smoke trail');
    };
    const up = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (!pointers.size && e.pointerType !== 'mouse') { pointer = undefined; setGesture('Move your cursor or drag with a finger'); }
    };
    const leave = () => { if (!pointers.size) pointer = undefined; };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(stage);
    stage.addEventListener('pointermove',move);
    stage.addEventListener('pointerdown',down);
    stage.addEventListener('pointerup',up);
    stage.addEventListener('pointercancel',up);
    stage.addEventListener('lostpointercapture',up);
    stage.addEventListener('pointerleave',leave);
    resize();
    if (enabled) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect();
      stage.removeEventListener('pointermove',move); stage.removeEventListener('pointerdown',down);
      stage.removeEventListener('pointerup',up); stage.removeEventListener('pointercancel',up);
      stage.removeEventListener('lostpointercapture',up); stage.removeEventListener('pointerleave',leave);
    };
  }, [enabled]);
  return <div className="motion-field">
    <div className="field-top"><span><i/> INTERACTIVE PORTRAIT</span><span>POINTER &amp; TOUCH</span></div>
    <div className={'field-stage'+(enabled?' is-interactive':'')} ref={stageRef}>
      <div className="field-grid" aria-hidden="true"/><div className="field-cross field-cross-top" aria-hidden="true">+</div><div className="field-cross field-cross-bottom" aria-hidden="true">+</div>
      <div className="field-axis" aria-hidden="true"><span>+</span><span>+</span></div>
      <canvas className="field-orbit" ref={canvasRef} aria-hidden="true"/>
      <img className="field-portrait" src={`${import.meta.env.BASE_URL}ajay-portrait.webp`} alt="Portrait of Ajay Jasper J" width={1100} height={1005} decoding="async" fetchPriority="high" draggable={false}/>
      <canvas className="field-trail" ref={trailRef} aria-hidden="true"/>
    </div>
    <div className="field-bottom"><span><MousePointer2 size={15}/>{enabled ? gesture : 'Motion paused'}</span><div className="field-controls">
      <button type="button" onClick={()=>resetRef.current()} aria-label="Reset motion field" title="Reset motion field"><RotateCcw size={17}/></button>
      <button type="button" onClick={onToggle} aria-label={enabled?'Pause animations':'Play animations'} title={enabled?'Pause animations':'Play animations'}>{enabled?<Pause size={17}/>:<Play size={17}/>}</button>
    </div></div>
  </div>;
}

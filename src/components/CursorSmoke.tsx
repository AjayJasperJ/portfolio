import { useEffect, useRef } from 'react';

/** Small page-wide smoke trail. Uses one canvas and no React updates per frame. */
export default function CursorSmoke({ enabled, theme }: { enabled:boolean; theme:'dark'|'light' }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas = ref.current;
    if (!canvas || !enabled || !matchMedia('(pointer: fine)').matches) return;
    const ctx=canvas.getContext('2d');
    if (!ctx) return;
    const sprite=document.createElement('canvas'); sprite.width=sprite.height=96;
    const s=sprite.getContext('2d')!;
    const grad=s.createRadialGradient(48,48,0,48,48,48);
    if(theme==='light'){
      grad.addColorStop(0,'rgba(62,123,83,.22)');
      grad.addColorStop(.35,'rgba(93,154,109,.11)');
      grad.addColorStop(.68,'rgba(145,183,129,.035)');
      grad.addColorStop(1,'rgba(145,183,129,0)');
    }else{
      grad.addColorStop(0,'rgba(210,255,145,.27)');
      grad.addColorStop(.35,'rgba(161,235,119,.15)');
      grad.addColorStop(.68,'rgba(100,195,108,.035)');
      grad.addColorStop(1,'rgba(88,160,103,0)');
    }
    s.fillStyle=grad; s.fillRect(0,0,96,96);
    let frame=0, w=0, h=0, last=0, x=-1000, y=-1000;
    let particles:{x:number;y:number;age:number;vx:number;vy:number}[]=[];
    const resize=()=>{w=window.innerWidth; h=window.innerHeight; canvas.width=w; canvas.height=h; particles=[];};
    function tick(now:number) {
      const dt=last?Math.min((now-last)/16.67,2):1;last=now;
      ctx.clearRect(0,0,w,h);
      for(const p of particles) {
        p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx+=Math.sin(p.y*.025)*.02;
        const size=34+p.age*1.15;
        ctx.globalAlpha=Math.max(0,(1-p.age/44)*.82);
        ctx.drawImage(sprite,p.x-size/2,p.y-size/2,size,size);
      }
      particles=particles.filter(p=>p.age<44);
      ctx.globalAlpha=1;
      frame=particles.length?requestAnimationFrame(tick):0;
      if (!frame) last=0;
    }
    const move=(e:PointerEvent)=>{
      if(e.pointerType!=='mouse'||document.hidden) return;
      if(Math.hypot(e.clientX-x,e.clientY-y)<7)return;
      x=e.clientX;y=e.clientY;
      particles.push({x,y,age:0,vx:(Math.random()-.5)*.6,vy:-.4-Math.random()*.3});
      if(particles.length>48) particles.shift();
      if(!frame)frame=requestAnimationFrame(tick);
    };
    resize(); window.addEventListener('resize',resize);window.addEventListener('pointermove',move,{passive:true});
    return ()=>{window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);cancelAnimationFrame(frame);ctx.clearRect(0,0,w,h);};
  },[enabled,theme]);
  return <canvas className="cursor-smoke" ref={ref} aria-hidden="true"/>;
}

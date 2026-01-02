
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { CameraState, CelestialObject, ObjectType, SimSettings, Vector2 } from './types';
import { INITIAL_BODIES, G } from './constants';
import { Sidebar } from './components/Sidebar';
import { Plus, Minus, Play, Pause, RefreshCcw, Menu, X, Target, Rocket, Settings as SettingsIcon, Map, Zap, Bomb, Scissors, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isZoneMap, setIsZoneMap] = useState(false);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [followingId, setFollowingId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [settings, setSettings] = useState<SimSettings>({
    timeScale: 0.01,
    showOrbits: true,
    showLabels: true,
    gravityEnabled: true,
    collisionsEnabled: true,
  });

  const cameraRef = useRef<CameraState>({ x: 0, y: 0, zoom: 150 });
  const objectsRef = useRef<CelestialObject[]>([]);
  const [uiObjects, setUiObjects] = useState<CelestialObject[]>([]);
  const requestRef = useRef<number>();
  
  const stateRef = useRef({ settings, isPaused, followingId, isStarted, isZoneMap });
  useEffect(() => { 
    stateRef.current = { settings, isPaused, followingId, isStarted, isZoneMap }; 
  }, [settings, isPaused, followingId, isStarted, isZoneMap]);

  // INITIALIZATION
  useEffect(() => {
    const bodies = [...INITIAL_BODIES] as CelestialObject[];
    const getAbsoluteVelocity = (bodyId: string): Vector2 => {
      const body = bodies.find(b => b.id === bodyId);
      if (!body || !body.parentId) return body?.vel || { x: 0, y: 0 };
      const parent = bodies.find(b => b.id === body.parentId);
      if (!parent) return { x: 0, y: 0 };
      const parentVel = getAbsoluteVelocity(parent.id);
      const dx = (body.pos.x) - (parent.pos.x);
      const dy = (body.pos.y) - (parent.pos.y);
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist === 0) return parentVel;
      const speed = Math.sqrt((G * (parent.mass || 1)) / dist);
      return { x: parentVel.x - speed * (dy / dist), y: parentVel.y + speed * (dx / dist) };
    };
    objectsRef.current = bodies.map(body => ({ ...body, vel: getAbsoluteVelocity(body.id!), orbitTrail: [] })) as CelestialObject[];
    setUiObjects(objectsRef.current);
  }, []);

  // DESTRUCTION ACTIONS
  const triggerSupernova = (id: string) => {
    const star = objectsRef.current.find(o => o.id === id);
    if (star) {
      star.isSupernova = true;
      star.explosionTime = 0;
    }
  };

  const explodeObject = (id: string) => {
    const obj = objectsRef.current.find(o => o.id === id);
    if (!obj) return;
    
    if (obj.type !== ObjectType.STAR) {
      const numFragments = 12;
      for (let i = 0; i < numFragments; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.008 + Math.random() * 0.025;
        objectsRef.current.push({
          id: `${obj.id}-frag-${Date.now()}-${i}`,
          name: `Frag. ${obj.name}`,
          type: ObjectType.BELT_PARTICLE,
          pos: { ...obj.pos },
          vel: { x: obj.vel.x + Math.cos(angle) * speed, y: obj.vel.y + Math.sin(angle) * speed },
          mass: obj.mass / numFragments,
          radius: obj.radius * 0.3,
          color: obj.color,
          orbitTrail: []
        });
      }
    }
    
    obj.isDestroyed = true;
    if (followingId === id) setFollowingId(null);
    setSelectedObjectId(null);
  };

  const crackObject = (id: string) => {
    const obj = objectsRef.current.find(o => o.id === id);
    if (obj) obj.isCracked = !obj.isCracked;
  };

  // PHYSICS CORE
  const stepPhysics = (dt: number) => {
    if (stateRef.current.isZoneMap) return;
    const objs = objectsRef.current;
    
    for (let i = objs.length - 1; i >= 0; i--) {
      const obj = objs[i];
      if (obj.isSupernova) {
        obj.explosionTime = (obj.explosionTime || 0) + dt * 0.05; 
        
        const currentExplosionRadiusAU = obj.radius + (5000 - obj.radius) * (obj.explosionTime || 0);

        objs.forEach(other => {
          if (other === obj || other.isDestroyed) return;
          const dx = other.pos.x - obj.pos.x;
          const dy = other.pos.y - obj.pos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < currentExplosionRadiusAU && dist > currentExplosionRadiusAU - 10) {
            const force = (1 / (dist + 0.5)) * 0.4;
            other.vel.x += (dx / dist) * force;
            other.vel.y += (dy / dist) * force;
          }
        });

        if (obj.explosionTime >= 1) {
          obj.isDestroyed = true;
          if (followingId === obj.id) setFollowingId(null);
          setSelectedObjectId(null);
        }
      }
    }

    const activeObjs = objs.filter(o => !o.isDestroyed);
    const accels = activeObjs.map(() => ({ x: 0, y: 0 }));
    
    if (stateRef.current.settings.gravityEnabled) {
      for (let i = 0; i < activeObjs.length; i++) {
        const objA = activeObjs[i];
        if (objA.isStatic || objA.isSupernova) continue;
        for (let j = 0; j < activeObjs.length; j++) {
          if (i === j) continue;
          const objB = activeObjs[j];
          if (objB.isSupernova) continue;
          const dx = objB.pos.x - objA.pos.x;
          const dy = objB.pos.y - objA.pos.y;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq);
          if (dist < 1e-12) continue;
          const f = (G * objB.mass) / distSq;
          accels[i].x += f * (dx / dist);
          accels[i].y += f * (dy / dist);
        }
      }
    }

    activeObjs.forEach((obj, i) => {
      if (!obj.isStatic && !obj.isSupernova) {
        obj.vel.x += accels[i].x * dt;
        obj.vel.y += accels[i].y * dt;
        obj.pos.x += obj.vel.x * dt;
        obj.pos.y += obj.vel.y * dt;
      }
      if (stateRef.current.settings.showOrbits && !obj.isSupernova) {
        obj.orbitTrail.push({ ...obj.pos });
        if (obj.orbitTrail.length > 400) obj.orbitTrail.shift();
      } else if (!stateRef.current.settings.showOrbits) {
        obj.orbitTrail = [];
      }
    });
    objectsRef.current = objs.filter(o => !o.isDestroyed);
  };

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dt = stateRef.current.isStarted ? (stateRef.current.isPaused || stateRef.current.isZoneMap ? 0 : stateRef.current.settings.timeScale) : 0.005;
    if (dt > 0) stepPhysics(dt);

    if (stateRef.current.followingId) {
      const target = objectsRef.current.find(o => o.id === stateRef.current.followingId);
      if (target) { cameraRef.current.x = target.pos.x; cameraRef.current.y = target.pos.y; }
    }

    const { width, height } = canvas;
    const { x: camX, y: camY, zoom } = cameraRef.current;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = stateRef.current.isZoneMap ? '#000810' : '#000408';
    ctx.fillRect(0, 0, width, height);

    const worldToScreen = (pos: Vector2) => ({ x: width / 2 + (pos.x - camX) * zoom, y: height / 2 + (pos.y - camY) * zoom });

    if (stateRef.current.isZoneMap) {
      objectsRef.current.forEach(obj => {
        if (obj.type === ObjectType.STAR) {
          const screenPos = worldToScreen(obj.pos);
          const m = Math.sqrt(obj.mass || 1) * zoom;
          ctx.beginPath(); ctx.fillStyle = 'rgba(239, 68, 68, 0.12)'; ctx.arc(screenPos.x, screenPos.y, 0.4*m, 0, 7); ctx.fill();
          ctx.beginPath(); ctx.strokeStyle = 'rgba(34, 197, 94, 0.15)'; ctx.lineWidth = 0.9*m; ctx.arc(screenPos.x, screenPos.y, 1.15*m, 0, 7); ctx.stroke();
          ctx.beginPath(); ctx.strokeStyle = 'rgba(14, 165, 233, 0.08)'; ctx.lineWidth = 3.4*m; ctx.arc(screenPos.x, screenPos.y, 3.3*m, 0, 7); ctx.stroke();
        }
      });
    }

    objectsRef.current.forEach(obj => {
      if (stateRef.current.isZoneMap && obj.type === ObjectType.MOON) return;
      const screenPos = worldToScreen(obj.pos);
      if (screenPos.x < -width || screenPos.x > width * 2 || screenPos.y < -height || screenPos.y > height * 2) return;

      if (!stateRef.current.isZoneMap && stateRef.current.settings.showOrbits && obj.orbitTrail.length > 1) {
        ctx.beginPath(); ctx.strokeStyle = obj.color + '33'; ctx.lineWidth = 1;
        const s = worldToScreen(obj.orbitTrail[0]); ctx.moveTo(s.x, s.y);
        obj.orbitTrail.slice(1).forEach(p => { const sp = worldToScreen(p); ctx.lineTo(sp.x, sp.y); }); ctx.stroke();
      }

      const isStar = obj.type === ObjectType.STAR;
      const scaleFloor = isStar ? 1.5 : 0.1;
      let visualRadius = Math.max(scaleFloor, obj.radius * zoom);

      if (obj.isSupernova && obj.explosionTime !== undefined) {
        const time = obj.explosionTime;
        const currentRadiusAU = obj.radius + (5000 - obj.radius) * time;
        const radiusExplosionVisual = currentRadiusAU * zoom;
        const opacity = Math.max(0, 0.6 * (1 - time)); 

        const grad = ctx.createRadialGradient(screenPos.x, screenPos.y, visualRadius, screenPos.x, screenPos.y, radiusExplosionVisual);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * opacity})`);
        grad.addColorStop(0.1, `rgba(255, 255, 100, ${0.7 * opacity})`);
        grad.addColorStop(0.3, `rgba(255, 120, 0, ${0.5 * opacity})`);
        grad.addColorStop(0.6, `rgba(200, 50, 255, ${0.3 * opacity})`);
        grad.addColorStop(0.9, `rgba(50, 50, 255, ${0.1 * opacity})`);
        grad.addColorStop(1, 'rgba(0, 0, 255, 0)');

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(screenPos.x, screenPos.y, radiusExplosionVisual, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, 1 - time * 2)})`;
        ctx.arc(screenPos.x, screenPos.y, visualRadius * (1 - time), 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      ctx.beginPath();
      ctx.fillStyle = obj.color;
      
      if (!stateRef.current.isZoneMap && obj.isDeformed) {
        const angle = Math.atan2(obj.vel.y, obj.vel.x);
        ctx.ellipse(screenPos.x, screenPos.y, visualRadius * 1.5, visualRadius * 0.8, angle, 0, Math.PI * 2);
      } else {
        ctx.arc(screenPos.x, screenPos.y, visualRadius, 0, Math.PI * 2);
      }
      ctx.fill();
      
      if (obj.hasRings) {
        const ringColor = stateRef.current.isZoneMap ? 'rgba(255,255,255,0.1)' : 'rgba(200,200,200,0.3)';
        const rRadius = (obj.ringRadius || 0.001) * zoom;
        ctx.beginPath();
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = Math.max(0.2, 0.00002 * zoom);
        ctx.ellipse(screenPos.x, screenPos.y, visualRadius + rRadius, (visualRadius + rRadius) * 0.4, 0.4, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (obj.isCracked) {
        ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) {
          ctx.beginPath(); ctx.moveTo(screenPos.x, screenPos.y);
          ctx.lineTo(screenPos.x + Math.cos(i*1.1)*visualRadius, screenPos.y + Math.sin(i*1.1)*visualRadius);
          ctx.stroke();
        }
      }

      if (stateRef.current.settings.showLabels) {
        // Los nombres SIEMPRE aparecen. El tamaño se achica proporcionalmente al menos zoom.
        // Cap a 14px máximo para que no crezcan infinitamente al hacer mucho zoom.
        const fontSize = Math.min(14, Math.max(0.5, 12 * (zoom / 150)));
        ctx.fillStyle = isStar ? 'white' : 'rgba(255,255,255,0.65)';
        ctx.font = `${isStar ? 'bold' : ''} ${fontSize}px Inter`;
        // Ajustamos también el offset para que se mantenga cerca sin importar el zoom
        const offset = Math.max(2, visualRadius + (4 * Math.min(1, zoom / 150)));
        ctx.fillText(obj.name.toUpperCase(), screenPos.x + offset, screenPos.y + (fontSize/3));
      }
    });

    requestRef.current = requestAnimationFrame(animate);
  }, [isZoneMap]);

  useEffect(() => { requestRef.current = requestAnimationFrame(animate); return () => cancelAnimationFrame(requestRef.current!); }, [animate]);

  const handleZoom = (f: number) => { cameraRef.current.zoom *= f; };
  const handlePan = (dx: number, dy: number) => { if (!stateRef.current.isStarted) return; setFollowingId(null); cameraRef.current.x += dx / cameraRef.current.zoom; cameraRef.current.y += dy / cameraRef.current.zoom; };

  const onCanvasClick = (e: React.MouseEvent) => {
    if (!isStarted) return;
    const { width, height } = canvasRef.current!;
    const { x, y, zoom } = cameraRef.current;
    const clicked = objectsRef.current.find(obj => {
      const sx = width / 2 + (obj.pos.x - x) * zoom;
      const sy = height / 2 + (obj.pos.y - y) * zoom;
      const r = Math.max(12, obj.radius * zoom + 5);
      return Math.sqrt((sx - e.clientX)**2 + (sy - e.clientY)**2) < r;
    });
    setSelectedObjectId(clicked?.id || null);
  };

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const uiBodies = objectsRef.current;

  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden select-none font-sans">
      <canvas ref={canvasRef} onMouseDown={e => {
        if (!isStarted) return;
        const startX = e.clientX, startY = e.clientY;
        const onMove = (me: MouseEvent) => handlePan(startX - me.clientX, startY - me.clientY);
        const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
        window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
      }} onClick={onCanvasClick} className={isStarted ? "cursor-move" : ""} />

      {!isStarted && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md">
            <div className="text-center space-y-10 p-20 rounded-[4rem] bg-black/60 border border-white/10 backdrop-blur-3xl shadow-[0_0_100px_rgba(37,99,235,0.2)]">
                <div className="space-y-4">
                  <h1 className="text-8xl font-black italic tracking-tighter bg-gradient-to-br from-white via-blue-200 to-blue-700 bg-clip-text text-transparent uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                    Space Sandbox
                  </h1>
                  <p className="text-blue-400/40 text-xs font-black tracking-[1em] uppercase">Simulador Astronómico de Precisión</p>
                </div>
                <button onClick={() => setIsStarted(true)} className="px-16 py-6 bg-blue-600 hover:bg-blue-500 rounded-full font-black uppercase tracking-[0.3em] text-lg transition-all shadow-[0_0_40px_rgba(37,99,235,0.5)] flex items-center gap-6 mx-auto group">
                  <Rocket size={24} className="group-hover:-translate-y-1 transition-transform"/>
                  INICIAR
                </button>
            </div>
        </div>
      )}

      {isStarted && (
        <>
            <div className="absolute top-8 left-8 z-30 flex flex-col gap-4">
                <div className="bg-black/60 backdrop-blur-3xl border border-white/10 p-5 rounded-3xl shadow-2xl">
                    <h1 className="text-sm font-black tracking-[0.2em] bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent uppercase italic">SYSTEM MONITOR</h1>
                    <button onClick={() => setIsZoneMap(!isZoneMap)} className={`mt-5 flex items-center justify-center gap-3 w-full px-5 py-3 rounded-2xl border font-black text-[10px] tracking-widest transition-all ${isZoneMap ? 'bg-blue-600 border-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'bg-white/5 border-white/10 text-white/40 hover:border-white/30'}`}>
                      <Map size={16}/>MAPA DE ZONAS
                    </button>
                </div>
            </div>

            <div className="absolute top-8 right-8 z-50">
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="flex items-center gap-4 px-8 py-4 bg-black/60 backdrop-blur-3xl border border-white/10 rounded-full hover:border-blue-500/50 transition-all shadow-2xl group">
                  {isSidebarOpen ? <X size={20} className="text-blue-400"/> : <Menu size={20} className="group-hover:rotate-90 transition-transform"/>}
                  <span className="text-xs font-black uppercase tracking-[0.2em]">{isSidebarOpen ? 'Cerrar' : 'Catálogo'}</span>
                </button>
            </div>

            <div className={`fixed top-0 right-0 h-full w-96 bg-black/95 backdrop-blur-[50px] border-l border-white/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-40 ${isSidebarOpen ? 'translate-x-0 shadow-[-50px_0_100px_rgba(0,0,0,0.9)]' : 'translate-x-full'}`}>
                <Sidebar objects={uiBodies} selectedId={selectedObjectId} onSelect={id => { setFollowingId(id); setSelectedObjectId(id); }} settings={settings} setSettings={setSettings} onClose={() => setIsSidebarOpen(false)} />
            </div>

            {selectedObjectId && (
              (() => {
                const selectedObject = objectsRef.current.find(o => o.id === selectedObjectId);
                if (!selectedObject) return null;
                return (
                  <div className="absolute bottom-32 left-8 w-[340px] z-30 animate-in slide-in-from-left duration-500">
                      <div className="bg-gradient-to-br from-blue-950/40 to-black/90 backdrop-blur-[60px] border border-white/20 p-8 rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
                          <div className="flex justify-between items-start mb-8">
                              <div>
                                  <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white drop-shadow-2xl">{selectedObject.name}</h2>
                                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mt-1">{selectedObject.type}</p>
                              </div>
                              <button onClick={() => setSelectedObjectId(null)} className="p-2 text-white/20 hover:text-white hover:bg-white/10 rounded-full transition-all"><X size={22}/></button>
                          </div>
                          
                          <div className="space-y-3 mb-10">
                              <div className="flex justify-between text-[11px] font-bold p-4 bg-white/5 rounded-2xl border border-white/5"><span className="text-white/30 uppercase tracking-widest">Masa Relativa</span><span className="text-blue-200">{selectedObject.mass.toExponential(2)} M☉</span></div>
                              <div className="flex justify-between text-[11px] font-bold p-4 bg-white/5 rounded-2xl border border-white/5"><span className="text-white/30 uppercase tracking-widest">Distancia Media</span><span className="text-blue-200">{(Math.sqrt(selectedObject.pos.x**2 + selectedObject.pos.y**2)).toFixed(2)} UA</span></div>
                          </div>

                          <div className="space-y-5">
                              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 border-b border-white/5 pb-3">Comandos de Acción</h3>
                              <div className="grid grid-cols-2 gap-4">
                                  {selectedObject.type === ObjectType.STAR && (
                                      <button onClick={() => triggerSupernova(selectedObjectId)} className="col-span-2 bg-gradient-to-r from-orange-600 to-red-700 hover:from-orange-500 hover:to-red-600 p-5 rounded-2xl flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] transition-all transform active:scale-95 shadow-xl shadow-orange-900/40"><Zap size={20}/> SUPERNOVA!</button>
                                  )}
                                  {(selectedObject.type === ObjectType.PLANET || selectedObject.type === ObjectType.EXOPLANET) && (
                                      <>
                                          <button onClick={() => crackObject(selectedObjectId)} className="bg-amber-600/10 hover:bg-amber-600/30 border border-amber-600/40 p-4 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase transition-all active:scale-95"><RotateCcw size={16} className="text-amber-500"/> {selectedObject.isCracked ? 'Restaurar' : 'Agrietar'}</button>
                                          <button onClick={() => explodeObject(selectedObjectId)} className="bg-rose-600 hover:bg-rose-500 p-4 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase transition-all active:scale-95 shadow-lg shadow-rose-900/30"><Bomb size={16}/> EXPLOTAR</button>
                                      </>
                                  )}
                                  {selectedObject.type === ObjectType.MOON && (
                                      <button onClick={() => explodeObject(selectedObjectId)} className="col-span-2 bg-rose-600 hover:bg-rose-500 p-5 rounded-2xl flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-rose-900/40"><Scissors size={20}/> ROMPER LUNA</button>
                                  )}
                                  {selectedObject.type === ObjectType.BELT_PARTICLE && (
                                      <button onClick={() => explodeObject(selectedObjectId)} className="col-span-2 bg-rose-600/10 hover:bg-rose-600/30 border border-rose-500/20 p-5 rounded-2xl flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] transition-all"><Bomb size={20}/> FRAGMENTAR</button>
                                  )}
                              </div>
                          </div>
                      </div>
                  </div>
                );
              })()
            )}

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 p-5 bg-black/60 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)] z-30">
                <div className="flex items-center gap-2">
                  <button onClick={() => handleZoom(1.35)} className="p-4 hover:bg-white/10 rounded-3xl transition-all active:scale-75 text-white/60 hover:text-white" title="Acercar"><Plus size={24}/></button>
                  <button onClick={() => handleZoom(0.75)} className="p-4 hover:bg-white/10 rounded-3xl transition-all active:scale-75 text-white/60 hover:text-white" title="Alejar"><Minus size={24}/></button>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <button onClick={() => setIsPaused(!isPaused)} className={`p-6 rounded-[2.2rem] transition-all hover:scale-110 active:scale-90 shadow-2xl ${isPaused ? 'bg-emerald-600 shadow-emerald-900/50' : 'bg-rose-600 shadow-rose-900/50'}`}>
                  {isPaused ? <Play size={28} fill="white" className="ml-1"/> : <Pause size={28} fill="white"/>}
                </button>
                <div className="w-px h-10 bg-white/10" />
                <button onClick={() => { objectsRef.current.forEach(o => o.orbitTrail = []); }} className="p-4 hover:bg-white/10 rounded-3xl transition-all hover:rotate-180 duration-700 text-white/60 hover:text-white" title="Limpiar Órbitas">
                  <RefreshCcw size={24}/>
                </button>
            </div>
        </>
      )}
    </div>
  );
};

export default App;

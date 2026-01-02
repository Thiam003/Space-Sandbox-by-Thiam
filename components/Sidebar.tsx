
import React, { useState } from 'react';
import { CelestialObject, ObjectType, SimSettings } from '../types';
import { Search, Settings, List, ChevronRight, X } from 'lucide-react';

interface SidebarProps {
  objects: CelestialObject[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  settings: SimSettings;
  setSettings: (s: SimSettings) => void;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ objects, selectedId, onSelect, settings, setSettings, onClose }) => {
  const [tab, setTab] = useState<'list' | 'settings'>('list');
  const [search, setSearch] = useState('');

  const filtered = objects.filter(o => o.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-full flex flex-col">
      <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-xs font-black uppercase tracking-[0.3em] text-blue-300/80">Exploración</h2>
        <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full text-white/30 hover:text-white transition-all"
        >
            <X size={18} />
        </button>
      </div>

      <div className="px-6 py-4">
        <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/5">
            <button 
                onClick={() => setTab('list')}
                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 ${tab === 'list' ? 'bg-blue-600 text-white shadow-lg' : 'text-white/30 hover:text-white/50'}`}
            >
                <List size={12} />
                Objetos
            </button>
            <button 
                onClick={() => setTab('settings')}
                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 ${tab === 'settings' ? 'bg-blue-600 text-white shadow-lg' : 'text-white/30 hover:text-white/50'}`}
            >
                <Settings size={12} />
                Ajustes
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 scrollbar-hide">
        {tab === 'list' ? (
          <>
            <div className="relative group">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-400 transition-colors" />
              <input 
                type="text" 
                placeholder="BUSCAR ASTRO..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-11 pr-4 text-[10px] font-bold tracking-widest focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-white/10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              {filtered.map(obj => (
                <button
                  key={obj.id}
                  onClick={() => onSelect(obj.id)}
                  className={`group w-full text-left px-5 py-4 rounded-2xl transition-all flex items-center justify-between border ${selectedId === obj.id ? 'bg-blue-600/10 border-blue-500/40 text-blue-100' : 'bg-white/0 border-transparent hover:bg-white/5 text-white/50'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.3)]" style={{ backgroundColor: obj.color }} />
                    <div className="flex flex-col">
                        <span className="text-[11px] font-black uppercase tracking-tight">{obj.name}</span>
                        <span className="text-[8px] opacity-40 font-bold uppercase tracking-widest">{obj.type}</span>
                    </div>
                  </div>
                  <ChevronRight size={14} className={`transition-all ${selectedId === obj.id ? 'opacity-100 translate-x-1 text-blue-400' : 'opacity-0 group-hover:opacity-100'}`} />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-10 py-4">
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] font-black text-white/20 uppercase tracking-[0.25em]">Tiempo</label>
                <span className="text-[10px] font-bold text-blue-400/60 tracking-widest">{settings.timeScale.toFixed(3)}</span>
              </div>
              <input 
                type="range" min="0" max="0.1" step="0.001" 
                value={settings.timeScale}
                onChange={(e) => setSettings({ ...settings, timeScale: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="space-y-5">
                <label className="block text-[10px] font-black text-white/20 uppercase tracking-[0.25em]">Visualización</label>
                <div className="space-y-2">
                    <Toggle label="Dibujar Órbitas" checked={settings.showOrbits} onChange={v => setSettings({ ...settings, showOrbits: v })} />
                    <Toggle label="Nombres de Astros" checked={settings.showLabels} onChange={v => setSettings({ ...settings, showLabels: v })} />
                </div>
            </div>

            <div className="space-y-5">
                <label className="block text-[10px] font-black text-white/20 uppercase tracking-[0.25em]">Física</label>
                <div className="space-y-2">
                    <Toggle label="Gravedad Newtoniana" checked={settings.gravityEnabled} onChange={v => setSettings({ ...settings, gravityEnabled: v })} />
                    <Toggle label="Colisiones Reales" checked={settings.collisionsEnabled} onChange={v => setSettings({ ...settings, collisionsEnabled: v })} />
                </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-8 mt-auto border-t border-white/5">
        <div className="text-[8px] font-black text-white/10 uppercase tracking-[0.3em] text-center">
            Escala Espacial: 2D Astronomical Map v2.5
        </div>
      </div>
    </div>
  );
};

const Toggle = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (v: boolean) => void }) => (
  <button 
    onClick={() => onChange(!checked)}
    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${checked ? 'bg-blue-600/5 border-blue-500/20' : 'bg-white/5 border-transparent hover:border-white/10'}`}
  >
    <span className={`text-[11px] font-bold transition-colors uppercase tracking-tight ${checked ? 'text-white' : 'text-white/40'}`}>{label}</span>
    <div className={`w-10 h-6 rounded-full transition-all relative p-1 flex items-center ${checked ? 'bg-blue-600' : 'bg-white/10'}`}>
      <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-xl ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
    </div>
  </button>
);

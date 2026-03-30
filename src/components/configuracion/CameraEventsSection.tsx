import React from 'react';
import { Camera } from 'lucide-react';
import { TruncatedLabel } from '../ui/TruncatedLabel';

interface CameraEventsSectionProps {
  events: any[];
  onToggle: (id: string) => void;
  onTimeChange: (id: string, time: number) => void;
}

export const CameraEventsSection: React.FC<CameraEventsSectionProps> = ({ events, onToggle, onTimeChange }) => {
  return (
    <section className="card p-0 overflow-hidden" data-testid="camera-events-section">
      <div className="px-6 py-4 border-b border-border bg-bg-secondary/30 flex items-center gap-2">
        <Camera size={16} className="text-primary" />
        <span className="label-xs text-text-primary uppercase tracking-wider">Eventos de Cámaras</span>
      </div>
      <div className="p-6 space-y-6">
        {events.map(event => (
          <CameraEventRow 
            key={event.id}
            name={event.name} 
            enabled={event.enabled} 
            time={event.time} 
            modified={event.modified} 
            base={event.base} 
            onToggle={() => onToggle(event.id)}
            onTimeChange={(time) => onTimeChange(event.id, time)}
            testId={`camera-event-${event.id}`}
          />
        ))}
      </div>
    </section>
  );
};

const CameraEventRow: React.FC<{ 
  name: string; 
  enabled: boolean; 
  time: number; 
  modified?: boolean; 
  base?: any; 
  onToggle: () => void;
  onTimeChange: (time: number) => void;
  testId: string;
}> = ({ name, enabled, time, modified, base, onToggle, onTimeChange, testId }) => (
  <div className="flex flex-col gap-1" data-testid={testId}>
    <div className="flex items-center justify-between gap-4">
      <TruncatedLabel className="body font-medium text-text-primary uppercase tracking-wider flex-1">
        {name}
      </TruncatedLabel>
      <div className="flex items-center gap-4 shrink-0">
        <Toggle enabled={enabled} onToggle={onToggle} />
        <select 
          value={time}
          onChange={(e) => onTimeChange(parseInt(e.target.value))}
          className="bg-bg-secondary border border-border rounded px-2 py-1 text-xs font-semibold focus:outline-none cursor-pointer hover:border-primary transition-colors"
          data-testid={`${testId}-time`}
        >
          {[3, 5, 10, 15, 30].map(t => (
            <option key={t} value={t}>{t} seg</option>
          ))}
        </select>
      </div>
    </div>
    {modified && <p className="text-[11px] text-info italic">Valor base: {base === 'desactivado' ? base : `${base} seg`}</p>}
  </div>
);

const Toggle: React.FC<{ enabled: boolean; onToggle: () => void }> = ({ enabled, onToggle }) => (
  <div 
    onClick={onToggle}
    className={`w-10 h-5 rounded-full relative transition-all cursor-pointer ${enabled ? 'bg-primary shadow-inner' : 'bg-border-strong'}`}
  >
    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${enabled ? 'right-0.5' : 'left-0.5'}`}></div>
  </div>
);

import React from 'react';
import { Truck, Info } from 'lucide-react';
import { TruncatedLabel } from '../ui/TruncatedLabel';

interface MonitoringSectionProps {
  config: any;
  onChange: (field: string, value: any) => void;
}

export const MonitoringSection: React.FC<MonitoringSectionProps> = ({ config, onChange }) => {
  return (
    <section className="card p-0 overflow-hidden" data-testid="monitoring-section">
      <div className="px-6 py-4 border-b border-border bg-bg-secondary/30 flex items-center gap-2">
        <div className="w-6 h-6 bg-primary-light rounded flex items-center justify-center text-primary">
          <Truck size={14} />
        </div>
        <span className="label-xs text-text-primary uppercase tracking-wider">Monitoreo: Alarmas de Unidad y Límites de Velocidad</span>
      </div>
      <div className="p-6 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <ParamInput 
            label="LÍMITE VELOCIDAD (KM/H)" 
            value={config.speedLimit} 
            modified={config.speedLimit !== 110} 
            base={110} 
            onChange={(val) => onChange('speedLimit', val)} 
            testId="input-speed-limit"
          />
          <ParamInput 
            label="FRENADO BRUSCO (SENS.)" 
            value={config.harshBraking} 
            onChange={(val) => onChange('harshBraking', val)} 
            testId="input-harsh-braking"
          />
          <ParamInput 
            label="GIRO REPENTINO (SENS.)" 
            value={config.suddenTurn} 
            onChange={(val) => onChange('suddenTurn', val)} 
            testId="input-sudden-turn"
          />
          <ParamInput 
            label="ACELERACIÓN BRUSCA (SENS.)" 
            value={config.harshAcceleration} 
            modified={config.harshAcceleration !== 0.50} 
            base={0.50} 
            onChange={(val) => onChange('harshAcceleration', val)} 
            testId="input-harsh-acceleration"
          />
          <ParamInput 
            label="TIEMPO CONDUCCIÓN (MIN)" 
            value={config.drivingTime} 
            onChange={(val) => onChange('drivingTime', val)} 
            testId="input-driving-time"
          />
          <ParamInput 
            label="TIEMPO RALENTÍ (MIN)" 
            value={config.idlingTime} 
            onChange={(val) => onChange('idlingTime', val)} 
            testId="input-idling-time"
          />
        </div>

        <div className="pt-6 border-t border-border">
          <div className="flex items-center gap-2 mb-4">
            <span className="label-xs text-text-tertiary uppercase tracking-wider">Límites de Velocidad por Zona</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ZoneConfig 
              label="URBANO" 
              speed={config.urbanSpeed} 
              time={config.urbanTime} 
              onSpeedChange={(val) => onChange('urbanSpeed', val)}
              onTimeChange={(val) => onChange('urbanTime', val)}
              testIdPrefix="urban"
            />
            <ZoneConfig 
              label="RURAL" 
              speed={config.ruralSpeed} 
              time={config.ruralTime} 
              onSpeedChange={(val) => onChange('ruralSpeed', val)}
              onTimeChange={(val) => onChange('ruralTime', val)}
              testIdPrefix="rural"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ParamInput: React.FC<{ 
  label: string; 
  value: number; 
  modified?: boolean; 
  base?: number; 
  onChange: (val: number) => void;
  testId?: string;
}> = ({ label, value, modified, base, onChange, testId }) => (
  <div className="space-y-2">
    <TruncatedLabel className="label-xs text-text-tertiary block leading-tight uppercase tracking-wider">
      {label}
    </TruncatedLabel>
    <div className="bg-bg-secondary border border-border rounded-lg px-3 py-2 flex items-center justify-between focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
      <input 
        type="number" 
        value={value} 
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)} 
        className="w-full bg-transparent text-sm font-semibold focus:outline-none"
        data-testid={testId}
      />
    </div>
    {modified && <p className="text-[11px] text-info italic">Valor base: {base}</p>}
  </div>
);

const ZoneConfig: React.FC<{ 
  label: string; 
  speed: number; 
  time: number; 
  onSpeedChange: (val: number) => void;
  onTimeChange: (val: number) => void;
  testIdPrefix: string;
}> = ({ label, speed, time, onSpeedChange, onTimeChange, testIdPrefix }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-text-primary"></div>
      <span className="label-xs text-text-primary">{label}</span>
    </div>
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="body-sm text-text-secondary">VELOCIDAD</span>
        <div className="flex items-center gap-2 bg-bg-secondary border border-border rounded px-3 py-1.5 w-32 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
          <input 
            type="number" 
            value={speed} 
            onChange={(e) => onSpeedChange(parseFloat(e.target.value) || 0)} 
            className="w-full bg-transparent text-sm font-semibold focus:outline-none text-right" 
            data-testid={`${testIdPrefix}-speed`}
          />
          <span className="text-xs text-text-tertiary">km/h</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="body-sm text-text-secondary">TIEMPO</span>
          <Info size={12} className="text-text-tertiary" />
        </div>
        <div className="flex items-center gap-2 bg-bg-secondary border border-border rounded px-3 py-1.5 w-32 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
          <input 
            type="number" 
            value={time} 
            onChange={(e) => onTimeChange(parseFloat(e.target.value) || 0)} 
            className="w-full bg-transparent text-sm font-semibold focus:outline-none text-right" 
            data-testid={`${testIdPrefix}-time`}
          />
          <span className="text-xs text-text-tertiary">seg</span>
        </div>
      </div>
    </div>
  </div>
);

import React from 'react';
import { Thermometer, Info } from 'lucide-react';
import { TruncatedLabel } from '../ui/TruncatedLabel';

interface TemperatureSectionProps {
  config: any;
  onChange: (field: string, value: any) => void;
}

export const TemperatureSection: React.FC<TemperatureSectionProps> = ({ config, onChange }) => {
  return (
    <section className="card p-6" data-testid="temperature-section">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Thermometer size={18} className="text-primary" />
          <span className="label-xs text-text-primary uppercase tracking-wider">Control de Temperatura</span>
        </div>
        <span className="badge bg-primary-light text-primary uppercase tracking-tighter">✓ Monitoreo Activo</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Sensor 1 */}
        <SensorConfig 
          label="SENSOR 1: CÁMARA FRIGORÍFICA" 
          min={config.temp1Min} 
          max={config.temp1Max} 
          onMinChange={(val) => onChange('temp1Min', val)}
          onMaxChange={(val) => onChange('temp1Max', val)}
          modifiedMax={config.temp1Max !== 8}
          baseMax={8}
          testIdPrefix="sensor1"
        />

        {/* Sensor 2 */}
        <SensorConfig 
          label="SENSOR 2: AMBIENTE CARGA" 
          min={config.temp2Min} 
          max={config.temp2Max} 
          onMinChange={(val) => onChange('temp2Min', val)}
          onMaxChange={(val) => onChange('temp2Max', val)}
          testIdPrefix="sensor2"
        />
      </div>
    </section>
  );
};

const SensorConfig: React.FC<{ 
  label: string; 
  min: number; 
  max: number; 
  onMinChange: (val: number) => void; 
  onMaxChange: (val: number) => void; 
  modifiedMax?: boolean; 
  baseMax?: number; 
  testIdPrefix: string; 
}> = ({ label, min, max, onMinChange, onMaxChange, modifiedMax, baseMax, testIdPrefix }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-1">
      <TruncatedLabel className="body font-medium text-text-primary uppercase tracking-wider">
        {label}
      </TruncatedLabel>
      <Info size={14} className="text-text-tertiary" />
    </div>
    <div className="grid grid-cols-2 gap-8">
      <div className="space-y-2">
        <span className="label-xs text-text-tertiary uppercase tracking-wider">Mínima</span>
        <div className="flex items-center gap-2 bg-bg-secondary border border-border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
          <input 
            type="number" 
            value={min} 
            onChange={(e) => onMinChange(parseFloat(e.target.value) || 0)} 
            className="w-full bg-transparent text-sm font-semibold focus:outline-none" 
            data-testid={`${testIdPrefix}-min`}
          />
          <span className="text-xs text-text-tertiary font-bold">°C</span>
        </div>
      </div>
      <div className="space-y-2">
        <span className="label-xs text-text-tertiary uppercase tracking-wider">Máxima</span>
        <div className="flex items-center gap-2 bg-bg-secondary border border-border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
          <input 
            type="number" 
            value={max} 
            onChange={(e) => onMaxChange(parseFloat(e.target.value) || 0)} 
            className="w-full bg-transparent text-sm font-semibold focus:outline-none" 
            data-testid={`${testIdPrefix}-max`}
          />
          <span className="text-xs text-text-tertiary font-bold">°C</span>
        </div>
        {modifiedMax && <p className="text-[11px] text-info italic">Valor base: {baseMax}°C</p>}
      </div>
    </div>
  </div>
);

import React from 'react';
import { Fuel, AlertTriangle, Info } from 'lucide-react';
import { TruncatedLabel } from '../ui/TruncatedLabel';

interface FuelManagementSectionProps {
  config: any;
  onChange: (field: string, value: any) => void;
}

export const FuelManagementSection: React.FC<FuelManagementSectionProps> = ({ config, onChange }) => {
  return (
    <section className="card p-0 overflow-hidden" data-testid="fuel-section">
      <div className="px-6 py-4 border-b border-border bg-bg-secondary/30 flex items-center gap-2">
        <Fuel size={16} className="text-primary" />
        <span className="label-xs text-text-primary uppercase tracking-wider font-bold">Gestión y Control de Combustible</span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Alerta de Nivel Crítico */}
        <div className="lg:col-span-4 space-y-4 border-r border-border pr-6">
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} className="text-warning" />
            <TruncatedLabel className="label-xs text-text-primary uppercase tracking-wider font-bold">Alerta de Nivel Crítico</TruncatedLabel>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative py-4">
                <input 
                  type="range" 
                  min="5" 
                  max="30" 
                  step="1"
                  value={config.fuelCriticalLevel} 
                  onChange={(e) => onChange('fuelCriticalLevel', parseInt(e.target.value))}
                  className="w-full h-1.5 bg-bg-tertiary rounded-lg appearance-none cursor-pointer accent-primary"
                  data-testid="fuel-range-slider"
                />
                <div className="absolute top-7 left-0 right-0 flex justify-between px-1">
                  <span className="text-[9px] text-text-tertiary font-bold">5%</span>
                  <span className="text-[9px] text-text-tertiary font-bold">30%</span>
                </div>
              </div>
              <div className="w-20 flex items-center gap-1 bg-bg-secondary border border-border rounded px-2 py-1.5 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                <input 
                  type="number" 
                  min="5"
                  max="30"
                  value={config.fuelCriticalLevel} 
                  onChange={(e) => {
                    const val = Math.min(30, Math.max(5, parseInt(e.target.value) || 5));
                    onChange('fuelCriticalLevel', val);
                  }}
                  className="w-full bg-transparent text-sm font-bold text-center focus:outline-none" 
                  data-testid="fuel-level-input"
                />
                <span className="text-xs text-text-tertiary font-bold">%</span>
              </div>
            </div>

            <div className="p-3 bg-danger/5 border border-danger/10 rounded-lg">
              <p className="text-[10px] text-danger font-medium leading-tight">
                Se activará una notificación de <span className="font-bold">prioridad alta</span> cuando el nivel del tanque sea inferior al <span className="font-bold">{config.fuelCriticalLevel}%</span>.
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[11px] text-info font-medium italic">Valor de fábrica: 15%</span>
          </div>
        </div>

        {/* Detección de Variaciones */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-6 border-r border-border pr-6">
          <div className="space-y-3">
            <div className="flex items-center gap-1">
              <TruncatedLabel className="label-xs text-text-primary uppercase tracking-wider font-bold">Detección de Carga</TruncatedLabel>
              <Info size={12} className="text-text-tertiary" />
            </div>
            <div className="flex items-center gap-2 bg-bg-secondary border border-border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
              <input 
                type="number" 
                value={config.fuelLoadDetection} 
                onChange={(e) => onChange('fuelLoadDetection', parseFloat(e.target.value) || 0)} 
                className="w-full bg-transparent text-sm font-semibold focus:outline-none" 
                data-testid="fuel-load-input"
              />
              <span className="text-xs text-text-tertiary font-bold">L</span>
            </div>
            <p className="text-[10px] text-text-tertiary leading-tight">Mínimo de litros incrementados para registrar un reabastecimiento.</p>
            <p className="text-[11px] text-info italic">Valor de fábrica: 25L</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-1">
              <TruncatedLabel className="label-xs text-text-primary uppercase tracking-wider font-bold">Detección de Extracción</TruncatedLabel>
              <Info size={12} className="text-text-tertiary" />
            </div>
            <div className="flex items-center gap-2 bg-bg-secondary border border-danger/30 rounded px-3 py-2 focus-within:ring-2 focus-within:ring-danger/20 focus-within:border-danger transition-all">
              <input 
                type="number" 
                value={config.fuelUnloadDetection} 
                onChange={(e) => onChange('fuelUnloadDetection', parseFloat(e.target.value) || 0)} 
                className="w-full bg-transparent text-sm font-semibold focus:outline-none" 
                data-testid="fuel-unload-input"
              />
              <span className="text-xs text-text-tertiary font-bold">L</span>
            </div>
            <p className="text-[10px] text-text-tertiary leading-tight">Mínimo de litros disminuidos para alertar una posible extracción no autorizada.</p>
            <p className="text-[11px] text-info italic">Valor de fábrica: 5L</p>
          </div>
        </div>

        {/* Configuración del Sensor */}
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center gap-1">
            <TruncatedLabel className="label-xs text-text-primary uppercase tracking-wider font-bold">Frecuencia de Reporte</TruncatedLabel>
          </div>
          <div className="relative">
            <select 
              value={config.fuelFrequency}
              onChange={(e) => onChange('fuelFrequency', e.target.value)}
              className="w-full bg-bg-secondary border border-border rounded px-3 py-2 text-sm font-semibold focus:outline-none appearance-none cursor-pointer hover:border-primary transition-colors pr-8"
              data-testid="fuel-frequency-select"
            >
              <option value="30 seg">Cada 30 segundos</option>
              <option value="60 seg">Cada 1 minuto</option>
              <option value="120 seg">Cada 2 minutos</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-tertiary">
              <Info size={14} />
            </div>
          </div>
          <p className="text-[10px] text-text-tertiary leading-tight">Intervalo de tiempo en el que el sensor actualiza el nivel de combustible.</p>
        </div>
      </div>
    </section>
  );
};

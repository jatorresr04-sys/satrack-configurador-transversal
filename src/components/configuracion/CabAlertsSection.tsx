import React from 'react';
import { Volume2, Play } from 'lucide-react';
import { TruncatedLabel } from '../ui/TruncatedLabel';

interface CabAlertsSectionProps {
  volume: number;
  videoOn: boolean;
  onVolumeChange: (val: number) => void;
  onVideoToggle: () => void;
}

export const CabAlertsSection: React.FC<CabAlertsSectionProps> = ({ volume, videoOn, onVolumeChange, onVideoToggle }) => {
  return (
    <div className="lg:col-span-4 space-y-8" data-testid="cab-alerts-section">
      <section className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Volume2 size={18} className="text-primary" />
          <TruncatedLabel className="label-xs text-text-primary uppercase tracking-wider font-bold">Alertas Sonoras en Cabina</TruncatedLabel>
        </div>
        <p className="body-sm text-text-secondary mb-6">Nivel de volumen para las notificaciones auditivas en tiempo real.</p>
        <div className="space-y-4">
          <div className="flex bg-bg-tertiary p-1 rounded-lg">
            {[
              { label: 'SILENCIO', value: 0 },
              { label: 'MÍNIMO', value: 33 },
              { label: 'MEDIO', value: 66 },
              { label: 'MÁXIMO', value: 100 }
            ].map((level) => (
              <button
                key={level.label}
                onClick={() => onVolumeChange(level.value)}
                className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                  volume === level.value
                    ? 'bg-white text-primary shadow-sm border border-border'
                    : 'text-text-tertiary hover:text-text-primary'
                }`}
                data-testid={`volume-btn-${level.label.toLowerCase()}`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Play size={18} className="text-primary" />
          <TruncatedLabel className="label-xs text-text-primary uppercase tracking-wider font-bold">Transmisión de Video en Vivo</TruncatedLabel>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="body font-medium text-text-primary">Con motor apagado</p>
            <p className="body-sm text-text-secondary">Permitir visualización remota con el vehículo detenido.</p>
          </div>
          <Toggle enabled={videoOn} onToggle={onVideoToggle} testId="video-toggle" />
        </div>
      </section>
    </div>
  );
};

const Toggle: React.FC<{ enabled: boolean; onToggle: () => void; testId?: string }> = ({ enabled, onToggle, testId }) => (
  <div 
    onClick={onToggle}
    className={`w-10 h-5 rounded-full relative transition-all cursor-pointer ${enabled ? 'bg-primary shadow-inner' : 'bg-border-strong'}`}
    data-testid={testId}
  >
    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${enabled ? 'right-0.5' : 'left-0.5'}`}></div>
  </div>
);

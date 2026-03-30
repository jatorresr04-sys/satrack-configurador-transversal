import React from 'react';
import { Settings, FileText, Wifi, Check, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  onGoToAlarms: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onGoToAlarms }) => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-6 bg-bg-secondary">
      <div className="max-w-[640px] w-full bg-white rounded-2xl border border-border p-12 shadow-sm flex flex-col items-center text-center">
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-bg-secondary rounded-full flex items-center justify-center text-[#94A3B8]">
            <Settings size={40} />
          </div>
          <div className="absolute -top-1 -right-1 w-8 h-8 bg-danger rounded-full border-4 border-white flex items-center justify-center text-white font-bold">
            !
          </div>
        </div>

        <h1 className="text-[22px] font-semibold mb-4 text-text-primary">
          Para empezar, configura tus alarmas base
        </h1>
        
        <p className="text-sm text-text-secondary leading-relaxed mb-8 max-w-[480px]">
          El Configurador Transversal necesita que primero definas qué eventos quieres monitorear. 
          Hazlo desde el Configurador de Alarmas y vuelve aquí para calibrarlos por grupo y por viaje.
        </p>

        <button 
          onClick={onGoToAlarms}
          className="self-end flex items-center gap-2 text-primary font-medium hover:underline"
        >
          <FileText size={18} />
          Ir al Configurador de Alarmas
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-[900px]">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <span className="text-lg font-bold">*</span>
            <span className="label-xs text-text-tertiary">PRERREQUISITO 01</span>
          </div>
          <p className="text-sm text-text-primary">Definición de umbrales críticos de velocidad y geocerca.</p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Wifi size={16} />
            <span className="label-xs text-text-tertiary">PRERREQUISITO 02</span>
          </div>
          <p className="text-sm text-text-primary">Mapeo de señales CAN-Bus para sensores de motor.</p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Check size={16} />
            <span className="label-xs text-text-tertiary">PRERREQUISITO 03</span>
          </div>
          <p className="text-sm text-text-primary">Validación de protocolo de transmisión de datos Satrack.</p>
        </div>
      </div>

      <div className="mt-12 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-danger"></div>
        <span className="label-xs text-text-tertiary">ESTADO OPERATIVO: CONFIGURACIÓN REQUERIDA</span>
      </div>
    </div>
  );
};

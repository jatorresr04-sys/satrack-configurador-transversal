import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  type: 'base' | 'override';
  tripId?: string;
  hasMonitor?: boolean;
}

export const ConfirmationModal: React.FC<ModalProps> = ({ isOpen, onClose, onConfirm, type, tripId = "TRIP-9902", hasMonitor = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-sm p-6">
      <div className="bg-white w-full max-w-[520px] rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8 space-y-6">
          <h2 className="text-xl font-semibold text-text-primary">
            {type === 'base' ? 'Confirmar cambios en los umbrales de alerta' : 'Ajuste temporal de alertas para este viaje'}
          </h2>

          <p className="text-sm text-text-secondary leading-relaxed">
            {type === 'base' 
              ? 'Estás ajustando desde qué valores recibirás alertas para toda tu flota. A partir de este cambio, el sistema te notificará cuando cualquier vehículo supere estos umbrales.'
              : `Estás modificando los umbrales de alerta solo para el viaje ${tripId}. Cuando el viaje finalice, el sistema volverá automáticamente a la configuración anterior de este grupo.`
            }
          </p>

          <div className="bg-bg-secondary rounded-xl overflow-hidden border border-border">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-bg-tertiary/50 border-b border-border">
                  <th className="px-4 py-2 label-xs text-text-tertiary">Parámetro</th>
                  <th className="px-4 py-2 label-xs text-text-tertiary">Antes</th>
                  <th className="px-4 py-2 label-xs text-text-tertiary text-center">→</th>
                  <th className="px-4 py-2 label-xs text-text-tertiary">Después</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="px-4 py-3 font-medium">Exceso velocidad</td>
                  <td className="px-4 py-3 text-text-tertiary">110 km/h</td>
                  <td className="px-4 py-3 text-center">→</td>
                  <td className="px-4 py-3 font-bold text-primary">105 km/h</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Aceleradas bruscas</td>
                  <td className="px-4 py-3 text-text-tertiary">0.50</td>
                  <td className="px-4 py-3 text-center">→</td>
                  <td className="px-4 py-3 font-bold text-primary">0.48</td>
                </tr>
              </tbody>
            </table>
          </div>

          {!hasMonitor && type === 'override' && (
            <div className="bg-warning-bg border border-warning/20 p-4 rounded-lg flex items-start gap-3">
              <span className="text-warning text-lg leading-none">⚠</span>
              <p className="text-xs text-text-primary leading-tight">
                Este grupo no tiene monitor de viajes activo. Tendrás que revertir este ajuste manualmente cuando el viaje termine.
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-4 pt-4">
            <button 
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-text-secondary hover:text-text-primary transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={onConfirm}
              className="btn-primary flex items-center gap-2"
            >
              {type === 'base' ? 'Aplicar a toda la flota' : 'Confirmar ajuste temporal'}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

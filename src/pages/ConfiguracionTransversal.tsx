import React from 'react';
import { AlertTriangle, CheckCircle, ArrowRight, ChevronRight, Truck, X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ConfigState } from '../types';
import { MonitoringSection } from '../components/configuracion/MonitoringSection';
import { CameraEventsSection } from '../components/configuracion/CameraEventsSection';
import { TemperatureSection } from '../components/configuracion/TemperatureSection';
import { FuelManagementSection } from '../components/configuracion/FuelManagementSection';
import { CabAlertsSection } from '../components/configuracion/CabAlertsSection';

interface ConfiguracionProps {
  isOverride?: boolean;
  groupName?: string;
  tripId?: string;
  author?: string;
  onSave: () => void;
  isInsideGroups?: boolean;
  onBack?: () => void;
}

const INITIAL_CONFIG: ConfigState = {
  speedLimit: 105,
  harshBraking: 0.45,
  suddenTurn: 0.55,
  harshAcceleration: 0.48,
  drivingTime: 240,
  idlingTime: 15,
  urbanSpeed: 80,
  urbanTime: 60,
  ruralSpeed: 80,
  ruralTime: 60,
  temp1Min: -18,
  temp1Max: 4,
  temp2Min: 15,
  temp2Max: 25,
  fuelCriticalLevel: 10,
  fuelLoadDetection: 20,
  fuelUnloadDetection: 10,
  fuelFrequency: '30 seg',
  volume: 66,
  videoOn: false,
  cameraEvents: [
    { id: '1', name: "Distracción celular", enabled: true, time: 5, modified: true, base: 10 },
    { id: '2', name: "Ojos cerrados", enabled: true, time: 5, modified: false, base: 5 },
    { id: '3', name: "Conductor distraído", enabled: true, time: 5, modified: false, base: 5 },
    { id: '4', name: "Bostezo", enabled: true, time: 5, modified: true, base: "desactivado" },
    { id: '5', name: "Conductor fumando", enabled: true, time: 5, modified: false, base: 5 },
  ]
};

export const ConfiguracionTransversal: React.FC<ConfiguracionProps> = ({ 
  isOverride = true, 
  groupName = "Flota Norte", 
  tripId = "TRIP-9902", 
  author = "Admin_Alexandria",
  onSave,
  isInsideGroups = false,
  onBack
}) => {
  const [config, setConfig] = React.useState<ConfigState>(INITIAL_CONFIG);
  const [isDirty, setIsDirty] = React.useState(false);
  const [showSaveModal, setShowSaveModal] = React.useState(false);
  const [showBackModal, setShowBackModal] = React.useState(false);
  const [comment, setComment] = React.useState('');

  const getChangedParams = () => {
    const changes: { label: string; old: any; new: any }[] = [];
    
    const checkChange = (field: keyof ConfigState, label: string) => {
      if (config[field] !== INITIAL_CONFIG[field]) {
        changes.push({ label, old: INITIAL_CONFIG[field], new: config[field] });
      }
    };

    checkChange('speedLimit', 'Límite Velocidad');
    checkChange('harshBraking', 'Frenado Brusco');
    checkChange('suddenTurn', 'Giro Repentino');
    checkChange('harshAcceleration', 'Aceleración Brusca');
    checkChange('drivingTime', 'Tiempo Conducción');
    checkChange('idlingTime', 'Tiempo Ralentí');
    checkChange('urbanSpeed', 'Velocidad Urbana');
    checkChange('urbanTime', 'Tiempo Exceso Urbano');
    checkChange('ruralSpeed', 'Velocidad Rural');
    checkChange('ruralTime', 'Tiempo Exceso Rural');
    checkChange('temp1Min', 'Temp 1 Mín');
    checkChange('temp1Max', 'Temp 1 Máx');
    checkChange('temp2Min', 'Temp 2 Mín');
    checkChange('temp2Max', 'Temp 2 Máx');
    checkChange('fuelCriticalLevel', 'Nivel Crítico Combustible');
    checkChange('fuelLoadDetection', 'Detección Carga');
    checkChange('fuelUnloadDetection', 'Detección Extracción');
    checkChange('fuelFrequency', 'Frecuencia de Reporte');
    checkChange('volume', 'Volumen de Alertas');
    checkChange('videoOn', 'Transmisión en Vivo');

    // Camera events
    config.cameraEvents.forEach((event, idx) => {
      const initialEvent = INITIAL_CONFIG.cameraEvents[idx];
      if (event.enabled !== initialEvent.enabled) {
        changes.push({ label: `Evento: ${event.name}`, old: initialEvent.enabled ? 'Activado' : 'Desactivado', new: event.enabled ? 'Activado' : 'Desactivado' });
      }
      if (event.time !== initialEvent.time) {
        changes.push({ label: `Tiempo: ${event.name}`, old: `${initialEvent.time}s`, new: `${event.time}s` });
      }
    });

    return changes;
  };

  const changedParams = getChangedParams();

  // Check for changes to update isDirty
  React.useEffect(() => {
    const hasChanges = JSON.stringify(config) !== JSON.stringify(INITIAL_CONFIG);
    setIsDirty(hasChanges);
  }, [config]);

  const handleFieldChange = (field: string, value: any) => {
    // Stress testing: basic sanitization for numeric inputs
    let sanitizedValue = value;
    if (typeof value === 'number') {
      if (field.includes('Speed')) sanitizedValue = Math.min(200, Math.max(0, value));
      if (field.includes('Time')) sanitizedValue = Math.min(1440, Math.max(0, value));
      if (field.includes('temp')) sanitizedValue = Math.min(100, Math.max(-100, value));
    }

    setConfig(prev => ({ ...prev, [field]: sanitizedValue }));
  };

  const handleCameraToggle = (id: string) => {
    setConfig(prev => ({
      ...prev,
      cameraEvents: prev.cameraEvents.map(e => e.id === id ? { ...e, enabled: !e.enabled } : e)
    }));
  };

  const handleCameraTimeChange = (id: string, time: number) => {
    setConfig(prev => ({
      ...prev,
      cameraEvents: prev.cameraEvents.map(e => e.id === id ? { ...e, time, modified: true } : e)
    }));
  };

  const handleBack = () => {
    if (isDirty) {
      setShowBackModal(true);
    } else if (onBack) {
      onBack();
    }
  };

  const handleConfirmSave = () => {
    onSave();
    setIsDirty(false);
    setShowSaveModal(false);
    setComment('');
    // In a real app, we would update INITIAL_CONFIG here
  };

  return (
    <div className="bg-bg-secondary min-h-screen" data-testid="configuracion-page">
      {/* Ajuste Temporal Banner */}
      {isOverride && (
        <div className="w-full bg-warning-bg border-b border-warning/30 px-8 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] font-medium text-text-primary uppercase tracking-wider">
            <AlertTriangle size={14} className="text-warning" />
            <span>
              Ajuste temporal activo · <span className="opacity-60">Autor:</span> {author} · <span className="opacity-60">Viaje:</span> {tripId}
            </span>
          </div>
          <button className="text-primary text-[10px] font-black hover:underline flex items-center gap-1 uppercase tracking-widest">
            VER LOGS <ArrowRight size={12} />
          </button>
        </div>
      )}

      <div className="p-8 max-w-[1400px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {isInsideGroups && (
              <button 
                onClick={handleBack}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-text-tertiary hover:bg-white hover:text-danger transition-all border border-transparent hover:border-border hover:shadow-sm group"
                title="Cancelar y volver"
                data-testid="btn-cancel-back"
              >
                <X size={24} className="group-hover:scale-110 transition-transform" />
              </button>
            )}
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black text-text-primary tracking-tight">
                  {isInsideGroups ? groupName : 'Configuración Transversal'}
                </h1>
                {isInsideGroups && (
                  <span className="px-2 py-1 rounded bg-primary text-white text-[9px] font-black tracking-widest uppercase shadow-sm shadow-primary/20">
                    EDICIÓN DE GRUPO
                  </span>
                )}
              </div>
              <p className="text-xs text-text-tertiary mt-1 font-medium uppercase tracking-[0.2em]">
                {isInsideGroups ? 'Ajustes específicos de telemetría y seguridad' : 'Parámetros globales para toda la flota operativa'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-border shadow-sm">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
              isInsideGroups ? 'bg-primary/10 text-primary' : 'bg-success-bg text-success'
            }`}>
              {isInsideGroups ? <Truck size={24} /> : <CheckCircle size={24} />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  isInsideGroups ? 'text-primary' : 'text-success'
                }`}>
                  {isInsideGroups ? 'Sincronización de Grupo' : 'Estado de Red'}
                </span>
              </div>
              <p className="text-sm font-bold text-text-primary">
                {isInsideGroups ? '98.4% de efectividad' : 'Sincronización Óptima'}
              </p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <MonitoringSection config={config} onChange={handleFieldChange} />

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
          <div className="lg:col-span-6">
            <CameraEventsSection 
              events={config.cameraEvents} 
              onToggle={handleCameraToggle} 
              onTimeChange={handleCameraTimeChange} 
            />
          </div>
          <CabAlertsSection 
            volume={config.volume} 
            videoOn={config.videoOn} 
            onVolumeChange={(val) => handleFieldChange('volume', val)}
            onVideoToggle={() => handleFieldChange('videoOn', !config.videoOn)}
          />
        </div>

        <TemperatureSection config={config} onChange={handleFieldChange} />

        <FuelManagementSection config={config} onChange={handleFieldChange} />

        {/* Footer Actions */}
        <div className="flex justify-end pt-8">
          <button 
            onClick={() => setShowSaveModal(true)}
            className="btn-primary flex items-center gap-2 px-8 shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
            data-testid="btn-save-changes"
          >
            Guardar cambios <ArrowRight size={18} />
          </button>
        </div>

        {/* Save Confirmation Modal */}
        <AnimatePresence>
          {showSaveModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text-primary/40 backdrop-blur-sm">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
              >
                <div className="p-6 border-b border-border">
                  <h3 className="text-lg font-bold text-text-primary">Confirmar Cambios</h3>
                  <p className="text-sm text-text-secondary mt-1">Se aplicarán los ajustes a {isInsideGroups ? `el grupo ${groupName}` : 'toda la flota'}.</p>
                </div>
                <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                  {changedParams.length > 0 && (
                    <div className="space-y-3">
                      <label className="label-xs text-text-tertiary">RESUMEN DE MODIFICACIONES ({changedParams.length})</label>
                      <div className="bg-bg-secondary rounded-lg border border-border overflow-hidden">
                        <table className="w-full text-xs">
                          <thead className="bg-bg-tertiary border-b border-border">
                            <tr>
                              <th className="px-3 py-2 text-left font-bold text-text-tertiary">PARÁMETRO</th>
                              <th className="px-3 py-2 text-center font-bold text-text-tertiary">ANTERIOR</th>
                              <th className="px-3 py-2 text-center font-bold text-text-tertiary">NUEVO</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {changedParams.map((change, idx) => (
                              <tr key={idx}>
                                <td className="px-3 py-2 text-text-primary font-medium">{change.label}</td>
                                <td className="px-3 py-2 text-center text-text-tertiary line-through">{change.old}</td>
                                <td className="px-3 py-2 text-center text-primary font-bold">{change.new}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="label-xs text-text-tertiary">COMENTARIO / JUSTIFICACIÓN (REQUERIDO)</label>
                    <textarea 
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Ej: Ajuste solicitado por gerencia para optimización de consumo..."
                      className="w-full h-24 p-3 bg-bg-secondary border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                      data-testid="textarea-comment"
                    />
                  </div>
                </div>
                <div className="p-6 bg-bg-secondary flex gap-3">
                  <button 
                    onClick={() => setShowSaveModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancelar
                  </button>
                  <button 
                    disabled={!comment.trim()}
                    onClick={handleConfirmSave}
                    className="flex-1 btn-primary disabled:opacity-50"
                    data-testid="btn-confirm-save"
                  >
                    Confirmar y Guardar
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Unsaved Changes Warning Modal */}
        <AnimatePresence>
          {showBackModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text-primary/40 backdrop-blur-sm">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
              >
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-warning-bg text-warning rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">Cambios sin guardar</h3>
                  <p className="text-sm text-text-secondary mt-2">
                    Tienes modificaciones pendientes. Si sales ahora, perderás todos los ajustes realizados.
                  </p>
                </div>
                <div className="p-6 bg-bg-secondary flex gap-3">
                  <button 
                    onClick={() => setShowBackModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Seguir editando
                  </button>
                  <button 
                    onClick={() => {
                      if (onBack) onBack();
                    }}
                    className="flex-1 bg-danger text-white px-4 py-2 rounded-md font-medium hover:bg-red-700 transition-colors"
                    data-testid="btn-exit-no-save"
                  >
                    Salir sin guardar
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};



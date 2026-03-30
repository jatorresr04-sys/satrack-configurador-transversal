import React from 'react';
import { Search, Calendar, Users, List, ArrowRight, Clock, AlertTriangle, ChevronDown, ChevronUp, ChevronRight, Settings } from 'lucide-react';
import { LogEntry } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const LOGS_DATA: (LogEntry & { oldVal?: string; newVal?: string; param?: string })[] = [
  { id: '1', timestamp: '24 Oct 2023 14:22:05.122', group: 'Flota Norte', category: 'COMBUSTIBLE', author: 'A. Rodriguez', authorType: 'human', changeType: 'manual', details: 'Ajuste de nivel crítico de 15% a 10%', oldVal: '15%', newVal: '10%', param: 'Nivel Crítico' },
  { id: '2', timestamp: '24 Oct 2023 14:15:33.001', group: 'Logística Int.', category: 'CÁMARAS', author: 'Watchdog_Engine', authorType: 'system', changeType: 'auto-reversion', details: 'Reversión automática por fin de viaje TRIP-9902', oldVal: 'Activado', newVal: 'Desactivado', param: 'Grabación Continua' },
  { id: '3', timestamp: '24 Oct 2023 13:58:12.872', group: 'Sensores Críticos', category: 'TEMPERATURA', author: 'M. Sanchez', authorType: 'human', changeType: 'manual', details: 'Ajuste de temperatura máxima de 8°C a 4°C', oldVal: '8°C', newVal: '4°C', param: 'Temp. Máxima' },
  { id: '4', timestamp: '24 Oct 2023 13:45:00.000', group: 'Configuración Global', category: 'ALARMAS', author: 'Cron_Job_71', authorType: 'system', changeType: 'auto-reversion', details: 'Sincronización periódica de flota', oldVal: 'v1.2', newVal: 'v1.3', param: 'Versión Perfil' },
];

export const RegistroCambios: React.FC = () => {
  const [expandedRow, setExpandedRow] = React.useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-8" data-testid="registros-page">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Registro de Cambios</h1>
          <p className="body-sm text-text-secondary mt-1">Log de auditoría inmutable de operaciones de telemetría y configuración del sistema.</p>
        </div>

        <div className="flex gap-4">
          <div className="bg-white border border-border rounded-xl p-4 flex items-center gap-4 shadow-sm min-w-[180px]" data-testid="stat-overrides">
            <div className="w-10 h-10 bg-info-bg rounded-full flex items-center justify-center text-info">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="label-xs text-text-tertiary">OVERRIDES ACTIVOS</p>
              <p className="text-xl font-bold">42</p>
            </div>
          </div>
          <div className="bg-white border border-border rounded-xl p-4 flex items-center gap-4 shadow-sm min-w-[180px] cursor-pointer hover:bg-bg-secondary transition-colors" data-testid="stat-reversions">
            <div className="w-10 h-10 bg-warning-bg rounded-full flex items-center justify-center text-warning">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="label-xs text-text-tertiary">REVERSIONES</p>
              <p className="text-xl font-bold">12</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
          <input
            type="text"
            placeholder="Búsqueda global (Parámetro, Autor, ID...)"
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            data-testid="search-logs"
          />
        </div>
        <FilterButton icon={<Calendar size={16} />} label="Rango de fechas" testId="filter-date" />
        <FilterButton icon={<Users size={16} />} label="Filtrar por Grupo" testId="filter-group" />
        <FilterButton icon={<List size={16} />} label="Tipo de cambio" testId="filter-type" />
      </div>

      {/* Table */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm" data-testid="logs-table">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-bg-secondary/50 border-b border-border">
              <th className="px-6 py-4 label-xs text-text-tertiary w-10"></th>
              <th className="px-6 py-4 label-xs text-text-tertiary">FECHA / HORA</th>
              <th className="px-6 py-4 label-xs text-text-tertiary">AJUSTE EN</th>
              <th className="px-6 py-4 label-xs text-text-tertiary">PARÁMETROS</th>
              <th className="px-6 py-4 label-xs text-text-tertiary">AUTOR</th>
              <th className="px-6 py-4 label-xs text-text-tertiary">TIPO</th>
            </tr>
          </thead>
          <tbody>
            {LOGS_DATA.map((log) => (
              <React.Fragment key={log.id}>
                <tr 
                  className={`border-b border-border hover:bg-bg-secondary/20 transition-colors cursor-pointer ${expandedRow === log.id ? 'bg-bg-secondary/10' : ''}`}
                  onClick={() => toggleRow(log.id)}
                  data-testid={`log-row-${log.id}`}
                >
                  <td className="px-6 py-4">
                    {expandedRow === log.id ? (
                      <ChevronUp size={16} className="text-primary" />
                    ) : (
                      <ChevronDown size={16} className="text-text-tertiary" />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-text-primary">{log.timestamp.split(' ').slice(0, 3).join(' ')}</p>
                    <p className="text-xs text-text-tertiary">{log.timestamp.split(' ').slice(3).join(' ')}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge bg-bg-tertiary text-text-secondary">{log.group}</span>
                  </td>
                  <td className="px-6 py-4">
                    <CategoryBadge category={log.category} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        log.authorType === 'system' ? 'bg-bg-tertiary text-text-tertiary' : 'bg-primary-light text-primary'
                      }`}>
                        {log.authorType === 'system' ? 'SYS' : log.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className={`text-sm ${log.authorType === 'system' ? 'italic text-text-tertiary' : 'text-text-primary'}`}>
                        {log.author}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <TypeBadge type={log.changeType} />
                  </td>
                </tr>
                <AnimatePresence>
                  {expandedRow === log.id && (
                    <tr>
                      <td colSpan={6} className="px-0 py-0">
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-bg-secondary/10"
                          data-testid={`log-detail-${log.id}`}
                        >
                          <div className="px-20 py-6 border-b border-border">
                            <div className="flex items-center gap-2 mb-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest">
                              <Settings size={12} />
                              Detalle de la modificación
                            </div>
                            <div className="bg-white border border-border rounded-xl p-4 shadow-sm">
                              <div className="grid grid-cols-3 gap-8">
                                <div>
                                  <p className="label-xs text-text-tertiary mb-1">PARÁMETRO</p>
                                  <p className="text-sm font-medium text-text-primary">{log.param}</p>
                                </div>
                                <div>
                                  <p className="label-xs text-text-tertiary mb-1">VALOR ANTERIOR</p>
                                  <p className="text-sm text-text-secondary line-through bg-bg-tertiary px-2 py-0.5 rounded inline-block">{log.oldVal}</p>
                                </div>
                                <div>
                                  <p className="label-xs text-text-tertiary mb-1">NUEVO VALOR</p>
                                  <p className="text-sm text-primary font-bold bg-primary-light px-2 py-0.5 rounded inline-block">{log.newVal}</p>
                                </div>
                              </div>
                              <div className="mt-4 pt-4 border-t border-border">
                                <p className="label-xs text-text-tertiary mb-1">COMENTARIO / JUSTIFICACIÓN</p>
                                <p className="text-sm text-text-secondary italic">"{log.details}"</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </tbody>
        </table>

        <div className="px-6 py-4 flex items-center justify-between bg-bg-secondary/20">
          <p className="text-xs text-text-tertiary">Mostrando 1-10 de 1,284 registros</p>
          <div className="flex items-center gap-2">
            <PaginationButton label="<" disabled />
            <PaginationButton label="1" active />
            <PaginationButton label="2" />
            <PaginationButton label="3" />
            <span className="text-text-tertiary">...</span>
            <PaginationButton label="129" />
            <PaginationButton label=">" />
          </div>
        </div>
      </div>
    </div>
  );
};

const FilterButton: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <button className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-lg text-sm text-text-secondary hover:bg-bg-secondary transition-colors">
    {icon}
    {label}
    <span className="ml-1 text-[10px]">▾</span>
  </button>
);

const CategoryBadge: React.FC<{ category: string }> = ({ category }) => {
  const colors = {
    ALARMAS: 'bg-info-bg text-info',
    CÁMARAS: 'bg-purple-bg text-purple',
    TEMPERATURA: 'bg-orange-bg text-orange',
    COMBUSTIBLE: 'bg-green-bg text-green',
  };
  return <span className={`badge ${colors[category as keyof typeof colors]}`}>{category}</span>;
};

const TypeBadge: React.FC<{ type: string }> = ({ type }) => {
  const configs = {
    manual: { label: '● MANUAL', color: 'bg-warning-bg text-warning' },
    'auto-reversion': { label: '● REVERSIÓN AUT.', color: 'bg-info-bg text-info' },
    'manual-reversion': { label: '● REVERSIÓN MANUAL', color: 'bg-bg-tertiary text-text-secondary' },
  };
  const config = configs[type as keyof typeof configs];
  return <span className={`badge ${config.color}`}>{config.label}</span>;
};

const PaginationButton: React.FC<{ label: string; active?: boolean; disabled?: boolean }> = ({ label, active, disabled }) => (
  <button 
    disabled={disabled}
    className={`w-8 h-8 flex items-center justify-center rounded-md text-xs font-medium transition-all ${
      active ? 'bg-primary text-white' : 'text-text-secondary hover:bg-bg-tertiary'
    } ${disabled ? 'opacity-30 cursor-not-allowed' : ''}`}
  >
    {label}
  </button>
);

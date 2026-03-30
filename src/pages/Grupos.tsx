import React from 'react';
import { Search, CheckCircle, AlertTriangle, ChevronRight, Truck, Bus, Package, Lock, Users } from 'lucide-react';
import { Group } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ConfiguracionTransversal } from './ConfiguracionTransversal';

const GROUPS_DATA: Group[] = [
  { id: 'FN-DIST-001', name: 'Flota Norte Distribución', type: 'flota', vehicles: 342, sync: 98, status: 'override' },
  { id: 'LPI-HEAVY-04', name: 'Logística Pesada Int.', type: 'camion', vehicles: 128, sync: 100, status: 'base' },
  { id: 'RD-ALPHA-09', name: 'Flota Pruebas R&D', type: 'flota', vehicles: 12, sync: 0, status: 'no-config' },
  { id: 'LM-URB-221', name: 'Last Mile - Urban', type: 'bus', vehicles: 892, sync: 84, status: 'override' },
];

interface GruposProps {
  onSave: () => void;
}

export const Grupos: React.FC<GruposProps> = ({ onSave }) => {
  const [activeTab, setActiveTab] = React.useState('Todos');
  const [selectedGroup, setSelectedGroup] = React.useState<Group | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredGroups = GROUPS_DATA.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         g.id.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeTab === 'Todos') return true;
    if (activeTab === 'Con Overrides') return g.status === 'override';
    if (activeTab === 'Sin Configuración') return g.status === 'no-config';
    if (activeTab === 'Sincronización < 90%') return g.sync < 90 && g.status !== 'no-config';
    return true;
  });

  if (selectedGroup) {
    return (
      <ConfiguracionTransversal 
        isInsideGroups
        groupName={selectedGroup.name}
        isOverride={selectedGroup.status === 'override'}
        onBack={() => setSelectedGroup(null)}
        onSave={onSave}
      />
    );
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto" data-testid="grupos-page">
      {/* Operational Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-0 mb-8 bg-white rounded-xl border border-border overflow-hidden shadow-sm" data-testid="operational-summary">
        <div className="p-6 border-l-4 border-primary">
          <div className="flex items-center justify-between mb-2">
            <span className="label-xs text-text-tertiary">TOTAL VEHÍCULOS</span>
            <Truck size={18} className="text-text-tertiary" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">1,284</span>
            <span className="text-success text-xs font-medium">↑12%</span>
          </div>
        </div>

        <div 
          className="p-6 border-l-4 border-warning bg-warning-bg/10 cursor-pointer hover:bg-warning-bg/20 transition-colors" 
          onClick={() => setActiveTab('Con Overrides')}
          data-testid="summary-overrides"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="label-xs text-text-tertiary">OVERRIDES TEMPORALES</span>
            <AlertTriangle size={18} className="text-warning" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">42</span>
            <span className="text-warning text-xs font-medium">↗5.4%</span>
          </div>
        </div>

        <div className="p-6" data-testid="summary-distribution">
          <div className="flex items-center justify-between mb-2">
            <span className="label-xs text-text-tertiary">DISTRIBUCIÓN DE FLOTA</span>
            <Users size={18} className="text-primary" />
          </div>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-xl font-bold">842</p>
              <p className="text-[10px] text-text-tertiary uppercase">PROPIA</p>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div>
              <p className="text-xl font-bold">442</p>
              <p className="text-[10px] text-text-tertiary uppercase">TERCEROS</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Tabs */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre o ID de grupo..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            data-testid="search-groups"
          />
        </div>
        <div className="flex bg-bg-tertiary p-1 rounded-lg" data-testid="tabs-groups">
          {['Todos', 'Con Overrides', 'Sin Configuración', 'Sincronización < 90%'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-white text-text-primary shadow-sm border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              data-testid={`tab-${tab.toLowerCase().replace(/\s/g, '-')}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="groups-grid">
        {filteredGroups.map((group) => (
          <GroupCard key={group.id} group={group} onClick={() => setSelectedGroup(group)} />
        ))}
        
        {/* Próximamente Card */}
        <div className="bg-bg-secondary border border-border border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center opacity-70" data-testid="card-upcoming">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-tertiary mb-4 shadow-sm">
            <Lock size={20} />
          </div>
          <span className="badge bg-border text-text-tertiary mb-2">PRÓXIMAMENTE</span>
          <h3 className="font-semibold text-text-primary">Crear Nuevo Grupo</h3>
          <p className="text-xs text-text-tertiary">Sistemas Operativos 2026</p>
        </div>
      </div>
    </div>
  );
};

const GroupCard: React.FC<{ group: Group; onClick: () => void }> = ({ group, onClick }) => {
  const getIcon = () => {
    if (group.status === 'no-config') return <AlertTriangle className="text-danger" size={20} />;
    if (group.type === 'flota') return <Package className="text-primary" size={20} />;
    if (group.type === 'camion') return <Truck className="text-primary" size={20} />;
    if (group.type === 'bus') return <Bus className="text-primary" size={20} />;
    return <Truck className="text-primary" size={20} />;
  };

  const getStatusBadge = () => {
    switch (group.status) {
      case 'override':
        return <span className="px-1.5 py-0.5 rounded bg-info-bg text-info text-[9px] font-bold uppercase tracking-wider">OVERRIDE</span>;
      case 'no-config':
        return <span className="px-1.5 py-0.5 rounded bg-danger-bg text-danger text-[9px] font-bold uppercase tracking-wider">PENDIENTE</span>;
      default:
        return null;
    }
  };

  const syncColor = group.sync >= 90 ? 'bg-primary' : group.sync >= 70 ? 'bg-warning' : 'bg-danger';

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`bg-white border rounded-xl p-5 cursor-pointer transition-all shadow-sm hover:shadow-md group flex flex-col justify-between h-full ${
        group.status === 'no-config' ? 'border-danger/20 bg-danger-bg/5' : 'border-border hover:border-primary/30'
      }`}
    >
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              group.status === 'no-config' ? 'bg-danger-bg' : 'bg-bg-tertiary group-hover:bg-primary/10'
            }`}>
              {getIcon()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-text-primary leading-tight text-sm">{group.name}</h3>
                {getStatusBadge()}
              </div>
              <p className="text-[10px] font-mono text-text-tertiary uppercase tracking-widest mt-0.5">ID: {group.id}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-y border-border/40">
          <div>
            <p className="text-[9px] font-bold text-text-tertiary uppercase mb-1 tracking-wider">Vehículos</p>
            <p className="text-lg font-black text-text-primary">{group.vehicles}</p>
          </div>
          <div>
            <p className="text-[9px] font-bold text-text-tertiary uppercase mb-1 tracking-wider">Sincronización</p>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-bold ${group.sync < 90 && group.status !== 'no-config' ? 'text-warning' : 'text-text-primary'}`}>
                {group.sync}%
              </span>
              <div className="flex-1 h-1 bg-bg-tertiary rounded-full overflow-hidden">
                <div className={`h-full ${syncColor} transition-all duration-500`} style={{ width: `${group.sync}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${
          group.status === 'no-config' ? 'text-danger' : 'text-text-tertiary group-hover:text-primary'
        }`}>
          {group.status === 'no-config' ? 'Configuración Requerida' : 'Gestionar Configuración'}
        </span>
        <ChevronRight size={16} className={`transition-transform group-hover:translate-x-1 ${
          group.status === 'no-config' ? 'text-danger' : 'text-text-tertiary group-hover:text-primary'
        }`} />
      </div>
    </motion.div>
  );
};

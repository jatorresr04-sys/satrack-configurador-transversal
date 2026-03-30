import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { EmptyState } from './pages/EmptyState';
import { Grupos } from './pages/Grupos';
import { ConfiguracionTransversal } from './pages/ConfiguracionTransversal';
import { RegistroCambios } from './pages/RegistroCambios';
import { ConfirmationModal } from './components/ui/ConfirmationModal';
import { Page, Group } from './types';
import { CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activePage, setActivePage] = React.useState<Page>('configuracion');
  const [selectedGroup, setSelectedGroup] = React.useState<Group | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [toast, setToast] = React.useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSave = () => {
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
    showToast(
      activePage === 'configuracion' && selectedGroup 
        ? `Ajuste temporal aplicado. Activo durante el viaje TRIP-9902.`
        : `Los umbrales de alerta fueron actualizados para toda tu flota.`,
      'success'
    );
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    if (type === 'success') {
      setTimeout(() => setToast(null), 4000);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'empty':
        return <EmptyState onGoToAlarms={() => showToast('Redirigiendo al Configurador de Alarmas...', 'success')} />;
      case 'grupos':
        return (
          <Grupos 
            onSelectGroup={(group) => {
              setSelectedGroup(group);
              setActivePage('configuracion');
            }} 
          />
        );
      case 'configuracion':
        return (
          <ConfiguracionTransversal 
            isOverride={!!selectedGroup && selectedGroup.status === 'override'}
            groupName={selectedGroup?.name}
            onSave={handleSave}
          />
        );
      case 'registros':
        return <RegistroCambios />;
      default:
        return <Grupos onSelectGroup={setSelectedGroup} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-secondary">
      <Navbar activePage={activePage} onPageChange={(page) => {
        setActivePage(page);
        if (page !== 'configuracion') setSelectedGroup(null);
      }} />
      
      <main className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedGroup?.id || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <ConfirmationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
        type={selectedGroup ? 'override' : 'base'}
        hasMonitor={selectedGroup?.sync !== undefined && selectedGroup.sync > 90}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`fixed top-20 right-6 z-[110] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl text-white ${
              toast.type === 'success' ? 'bg-success' : 'bg-danger'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
            <span className="text-sm font-medium">{toast.message}</span>
            {toast.type === 'error' && (
              <button onClick={() => setToast(null)} className="ml-2 hover:opacity-80">
                <XCircle size={16} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

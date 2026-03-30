import React from 'react';
import { Bell, Settings, User } from 'lucide-react';
import { Page } from '../../types';

interface NavbarProps {
  activePage: Page;
  onPageChange: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onPageChange }) => {
  const navItems = [
    { id: 'configuracion', label: 'Configuración Transversal' },
    { id: 'grupos', label: 'Grupos' },
    { id: 'registros', label: 'Registro de Cambios' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-border z-50 px-6 flex items-center justify-between">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-2">
          <span className="text-primary font-bold text-xl tracking-tight">SATRACK</span>
        </div>

        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id as Page)}
              className={`h-16 flex items-center border-b-2 transition-all px-1 font-medium text-sm ${
                activePage === item.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-5">
        {/* Removed notifications, settings, and profile as per user request */}
      </div>
    </nav>
  );
};

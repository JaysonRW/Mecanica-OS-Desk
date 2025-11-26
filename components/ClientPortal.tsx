import React, { useState } from 'react';
import { Customer, ServiceOrder, Recommendation } from '../types';
import { Card } from './Card';
import { Button } from './Button';
import { Car, Calendar, Wrench, AlertTriangle, ChevronRight, LogOut, FileText, Camera } from 'lucide-react';

interface ClientPortalProps {
  user: Customer;
  onLogout: () => void;
}

type Tab = 'Dashboard' | 'Histórico' | 'O.S Detalhe' | 'Recomendações';

export const ClientPortal: React.FC<ClientPortalProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Dashboard');
  const [selectedOS, setSelectedOS] = useState<ServiceOrder | null>(null);

  // Helper to change tab
  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab !== 'O.S Detalhe') setSelectedOS(null);
  };

  // Helper to view details
  const handleViewDetails = (os: ServiceOrder) => {
    setSelectedOS(os);
    setActiveTab('O.S Detalhe');
  };

  const TabButton: React.FC<{ name: Tab; label: string }> = ({ name, label }) => (
    <button
      onClick={() => handleTabChange(name)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap
        ${activeTab === name 
          ? 'bg-hg-red text-white shadow-lg shadow-red-900/20' 
          : 'bg-transparent text-neutral-400 hover:text-white hover:bg-white/5'
        }`}
    >
      {label}
    </button>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        const lastService = user.serviceHistory.length > 0 ? user.serviceHistory[0] : null;
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold text-hg-red mb-2">Dashboard do Veículo</h2>
            
            <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-hg-muted text-sm mb-1">Modelo:</p>
                <h3 className="text-2xl font-bold text-white mb-2">{user.vehicle.model}</h3>
                <p className="text-hg-muted text-sm mb-1">Placa:</p>
                <div className="bg-black/40 px-3 py-1 rounded inline-block font-mono text-white border border-neutral-700">
                  {user.vehicle.plate}
                </div>
              </div>
              <div className="hidden md:block text-hg-red opacity-20">
                <Car size={80} />
              </div>
            </Card>

            <Card title="Último Serviço">
               {lastService ? (
                 <div>
                   <h4 className="text-white font-semibold text-lg">{lastService.description}</h4>
                   <p className="text-hg-muted mt-1">Realizado em {new Date(lastService.date).toLocaleDateString('pt-BR')}</p>
                   <div className="mt-4 flex justify-end">
                      <Button variant="ghost" className="text-sm py-1" onClick={() => handleViewDetails(lastService)}>
                        Ver Detalhes <ChevronRight size={16} className="ml-1" />
                      </Button>
                   </div>
                 </div>
               ) : (
                 <p className="text-hg-muted">Nenhum serviço registrado.</p>
               )}
            </Card>

            {/* Quick Actions / Status Summary */}
            <div className="grid grid-cols-2 gap-4">
                <div 
                    onClick={() => handleTabChange('Recomendações')}
                    className="bg-hg-card border border-neutral-800 p-4 rounded-xl cursor-pointer hover:border-hg-red/50 transition-colors"
                >
                    <div className="text-hg-red mb-2"><AlertTriangle /></div>
                    <div className="text-2xl font-bold">{user.recommendations.length}</div>
                    <div className="text-sm text-hg-muted">Recomendações</div>
                </div>
                <div 
                    onClick={() => handleTabChange('Histórico')}
                    className="bg-hg-card border border-neutral-800 p-4 rounded-xl cursor-pointer hover:border-hg-red/50 transition-colors"
                >
                    <div className="text-hg-red mb-2"><Calendar /></div>
                    <div className="text-2xl font-bold">{user.serviceHistory.length}</div>
                    <div className="text-sm text-hg-muted">Serviços Feitos</div>
                </div>
            </div>
          </div>
        );

      case 'Histórico':
        return (
          <div className="space-y-4 animate-fade-in">
             <h2 className="text-xl font-bold text-hg-red mb-4">Histórico de O.S</h2>
             <div className="bg-hg-card border border-neutral-800 rounded-xl overflow-hidden">
                {user.serviceHistory.length > 0 ? (
                  <div className="divide-y divide-neutral-800">
                    {user.serviceHistory.map((service) => (
                      <div key={service.id} className="p-4 hover:bg-white/5 transition-colors flex items-center justify-between group">
                        <div className="flex-1">
                          <p className="text-hg-muted text-sm">{new Date(service.date).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'})}</p>
                          <p className="text-white font-medium">{service.summary}</p>
                        </div>
                        <Button variant="ghost" className="text-hg-red hover:text-red-400 text-sm" onClick={() => handleViewDetails(service)}>
                          Ver
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-hg-muted">
                    Nenhum histórico encontrado.
                  </div>
                )}
             </div>
          </div>
        );

      case 'O.S Detalhe':
        if (!selectedOS) {
            return (
                <div className="text-center py-10 animate-fade-in">
                    <Wrench className="mx-auto text-neutral-700 mb-4" size={48} />
                    <p className="text-hg-muted">Selecione um serviço no histórico para ver os detalhes.</p>
                    <Button variant="outline" className="mt-4" onClick={() => setActiveTab('Histórico')}>
                        Ir para Histórico
                    </Button>
                </div>
            )
        }
        return (
          <div className="space-y-6 animate-fade-in">
             <div className="flex items-center gap-2 mb-2">
                <Button variant="ghost" className="p-0 text-hg-muted hover:text-white" onClick={() => setActiveTab('Histórico')}>
                    <ChevronRight className="rotate-180" size={20}/> Voltar
                </Button>
             </div>
             <h2 className="text-xl font-bold text-hg-red">Detalhes da O.S</h2>
             
             <Card className="space-y-4">
                <div>
                    <span className="text-hg-muted text-sm block">Data:</span>
                    <span className="text-white font-medium">{new Date(selectedOS.date).toLocaleDateString('pt-BR')}</span>
                </div>
                <div>
                    <span className="text-hg-muted text-sm block">Serviços:</span>
                    <span className="text-white font-medium">{selectedOS.description}</span>
                </div>
                <div>
                    <span className="text-hg-muted text-sm block">Peças trocadas:</span>
                    <span className="text-white font-medium">
                        {selectedOS.parts.length > 0 ? selectedOS.parts.join(', ') : 'Nenhuma peça listada'}
                    </span>
                </div>
                <div className="pt-4 border-t border-neutral-800">
                    <span className="text-hg-muted text-sm block">Valor Total:</span>
                    <span className="text-xl font-bold text-green-500">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(selectedOS.totalValue)}
                    </span>
                </div>
             </Card>

             <Card title="Fotos antes/depois (exemplo)">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-video bg-neutral-800 rounded-lg flex items-center justify-center border border-neutral-700">
                        <Camera className="text-neutral-600" />
                    </div>
                    <div className="aspect-video bg-neutral-800 rounded-lg flex items-center justify-center border border-neutral-700">
                        <Camera className="text-neutral-600" />
                    </div>
                 </div>
             </Card>
          </div>
        );

      case 'Recomendações':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold text-hg-red mb-4">Recomendações</h2>
            
            <div className="space-y-4">
                {user.recommendations.map((rec) => (
                    <Card key={rec.id} className="border-l-4 border-l-hg-red">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="text-white font-bold text-lg">{rec.title}</h4>
                                <p className="text-hg-muted text-sm mt-1">{rec.description}</p>
                                {rec.dueDate && (
                                    <p className="text-neutral-500 text-xs mt-2">{rec.dueDate}</p>
                                )}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="sticky bottom-4">
                <Button fullWidth className="shadow-2xl">
                    Agendar serviço
                </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-hg-black pb-20 md:pb-8">
      {/* Header */}
      <header className="pt-6 pb-4 px-4 text-center border-b border-neutral-900 bg-hg-black sticky top-0 z-20">
        <div className="flex items-center justify-between max-w-2xl mx-auto mb-4">
             <div className="w-10"></div> {/* Spacer for centering */}
             <div className="text-center">
                <h1 className="text-2xl font-black text-hg-red tracking-tight">MECÂNICA OS DESK</h1>
                <p className="text-xs text-hg-muted">Portal do Cliente</p>
             </div>
             <button onClick={onLogout} className="w-10 flex justify-end text-neutral-500 hover:text-white">
                <LogOut size={20} />
             </button>
        </div>
        
        {/* Navigation Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar justify-start md:justify-center px-2 py-2 snap-x">
          <TabButton name="Dashboard" label="Dashboard" />
          <TabButton name="Histórico" label="Histórico" />
          <TabButton name="O.S Detalhe" label="O.S Detalhe" />
          <TabButton name="Recomendações" label="Recomendações" />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto p-4">
        {renderContent()}
      </main>
    </div>
  );
};
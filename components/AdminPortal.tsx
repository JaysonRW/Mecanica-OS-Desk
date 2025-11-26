import React, { useState } from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { MOCK_DB } from '../constants';
import { LogOut, Plus, Search, User, Settings } from 'lucide-react';
import { Input } from './Input';

interface AdminPortalProps {
  onLogout: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter mock DB based on search
  const customers = MOCK_DB.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-hg-black p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-black text-hg-red">MECÂNICA OS DESK</h1>
                <p className="text-hg-muted">Painel Administrativo</p>
            </div>
            <Button variant="ghost" onClick={onLogout}>
                <LogOut className="mr-2" size={18} /> Sair
            </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-neutral-900 border-neutral-800">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-900/30 text-blue-400 rounded-lg">
                        <User size={24} />
                    </div>
                    <div>
                        <p className="text-hg-muted text-sm">Clientes Ativos</p>
                        <p className="text-2xl font-bold text-white">{MOCK_DB.length}</p>
                    </div>
                </div>
            </Card>
             <Card className="bg-neutral-900 border-neutral-800">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-hg-red/20 text-hg-red rounded-lg">
                        <Settings size={24} />
                    </div>
                    <div>
                        <p className="text-hg-muted text-sm">Serviços Hoje</p>
                        <p className="text-2xl font-bold text-white">4</p>
                    </div>
                </div>
            </Card>
        </div>

        <Card title="Gerenciar Clientes e Serviços" className="min-h-[500px]">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-3.5 text-neutral-500" size={18} />
                    <Input 
                        placeholder="Buscar por nome ou placa..." 
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button>
                    <Plus size={18} className="mr-2" /> Novo Cadastro
                </Button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-neutral-800 text-hg-muted text-sm">
                            <th className="py-3 px-2 font-medium">Nome</th>
                            <th className="py-3 px-2 font-medium">Veículo</th>
                            <th className="py-3 px-2 font-medium">Placa</th>
                            <th className="py-3 px-2 font-medium text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(customer => (
                            <tr key={customer.id} className="border-b border-neutral-800 hover:bg-white/5 transition-colors">
                                <td className="py-4 px-2 text-white">{customer.name}</td>
                                <td className="py-4 px-2 text-neutral-300">{customer.vehicle.model}</td>
                                <td className="py-4 px-2 font-mono text-neutral-400">{customer.vehicle.plate}</td>
                                <td className="py-4 px-2 text-right">
                                    <button className="text-sm text-hg-red hover:underline mr-4">Editar</button>
                                    <button className="text-sm text-neutral-400 hover:text-white">Ver Histórico</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {customers.length === 0 && (
                    <div className="text-center py-8 text-neutral-500">
                        Nenhum cliente encontrado.
                    </div>
                )}
            </div>
        </Card>
      </div>
    </div>
  );
};
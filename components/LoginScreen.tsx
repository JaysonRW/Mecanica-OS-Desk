import React, { useState } from 'react';
import { DataService } from '../services/dataService';
import { AuthSession } from '../types';
import { Button } from './Button';
import { Input } from './Input';
import { AlertCircle, Loader2, KeyRound } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (session: AuthSession) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [cpf, setCpf] = useState('');
  const [plate, setPlate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const session = await DataService.login(cpf, plate);
      onLoginSuccess(session);
    } catch (err: any) {
      setError(err.message || 'Erro ao realizar login');
    } finally {
      setIsLoading(false);
    }
  };

  const fillClient = () => {
    setCpf('123.456.789-00');
    setPlate('ABC-1D23');
    setError(null);
  };

  const fillAdmin = () => {
    setCpf('admin');
    setPlate('admin');
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-hg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-hg-red/10 rounded-full blur-[100px]" />
      
      <div className="w-full max-w-md bg-hg-dark border border-neutral-800 p-8 rounded-2xl shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-hg-red tracking-tight mb-2">MECÂNICA OS DESK</h1>
          <p className="text-hg-muted text-sm">Portal do Cliente</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
             <Input 
                placeholder="Placa do veículo (Ex: ABC-1D23)" 
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                maxLength={8}
                label="Placa"
              />
              <Input 
                placeholder="CPF do proprietário" 
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                label="CPF"
              />
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-900/50 text-red-200 text-sm p-3 rounded-lg flex items-center gap-2">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : 'Entrar'}
          </Button>
        </form>
        
        {/* Test Credentials Section */}
        <div className="mt-8 pt-6 border-t border-neutral-800">
            <div className="flex items-center justify-center gap-2 text-hg-muted mb-4">
                <KeyRound size={14} />
                <span className="text-xs font-semibold uppercase tracking-wider">Acesso Rápido (Teste)</span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" onClick={fillClient} type="button" className="text-xs py-2 h-auto flex flex-col gap-1">
                    <span className="font-bold text-white">Cliente</span>
                    <span className="font-normal text-[10px] text-neutral-400">João da Silva</span>
                </Button>
                <Button variant="secondary" onClick={fillAdmin} type="button" className="text-xs py-2 h-auto flex flex-col gap-1">
                    <span className="font-bold text-white">Admin</span>
                    <span className="font-normal text-[10px] text-neutral-400">Acesso Total</span>
                </Button>
            </div>
            
            <p className="text-[10px] text-neutral-600 text-center mt-3 font-mono">
                Cliente: CPF 123.456.789-00 / Placa ABC-1D23
            </p>
        </div>
      </div>
    </div>
  );
};
export enum UserRole {
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN'
}

export interface ServiceItem {
  id: string;
  description: string;
  price?: number;
}

export interface ServiceOrder {
  id: string;
  date: string; // ISO Date YYYY-MM-DD
  summary: string; // e.g., "Troca de óleo"
  description: string; // Detailed description
  parts: string[];
  totalValue: number;
  status: 'Concluído' | 'Em Andamento' | 'Agendado';
  images?: string[]; // URLs or base64
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  status: 'Previsto' | 'Recomendada' | 'Urgente';
  dueDate?: string; // e.g. "Daqui 30 dias" or specific date
}

export interface Vehicle {
  model: string;
  plate: string;
  year?: string;
  color?: string;
}

export interface Customer {
  id: string;
  name: string;
  cpf: string;
  vehicle: Vehicle;
  serviceHistory: ServiceOrder[];
  recommendations: Recommendation[];
}

export interface AuthSession {
  user: Customer | null;
  role: UserRole | null;
  isAuthenticated: boolean;
}
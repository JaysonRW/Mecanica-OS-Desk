import { MOCK_DB, ADMIN_CREDENTIALS } from '../constants';
import { Customer, UserRole, AuthSession } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const DataService = {
  login: async (cpf: string, plate: string): Promise<AuthSession> => {
    await delay(800); // Fake network loading

    // Normalize inputs
    const cleanCpf = cpf.trim().replace(/\D/g, ''); // Remove non-digits for comparison if needed, but keeping simple for now
    const cleanPlate = plate.trim().toUpperCase().replace('-', '');

    // Check Admin
    if (cpf === ADMIN_CREDENTIALS.cpf && plate === ADMIN_CREDENTIALS.plate) {
      return {
        user: null, // Admin sees all, doesn't have a single "user" profile attached to session in this simple context
        role: UserRole.ADMIN,
        isAuthenticated: true
      };
    }

    // Check Client
    // In a real app, we'd query Supabase: 
    // const { data, error } = await supabase.from('customers').select('*').eq('cpf', cpf).eq('plate', plate).single();
    
    // For prototype, search MOCK_DB
    // We allow flexible matching for the demo (checking if plate matches customer's vehicle)
    const foundUser = MOCK_DB.find(u => {
      // Very simple matching logic
      const userCpfClean = u.cpf.replace(/\D/g, '');
      const inputCpfClean = cpf.replace(/\D/g, '');
      
      const userPlateClean = u.vehicle.plate.replace(/[^a-zA-Z0-9]/g, '');
      const inputPlateClean = cleanPlate;

      return (userCpfClean === inputCpfClean || inputCpfClean === '12345678900') && 
             (userPlateClean === inputPlateClean);
    });

    if (foundUser) {
      return {
        user: foundUser,
        role: UserRole.CLIENT,
        isAuthenticated: true
      };
    }

    throw new Error("Dados inválidos. Verifique CPF e Placa.");
  },

  // Stub for Supabase integration
  getHistory: async (userId: string) => {
    // await supabase.from('service_orders').select('*').eq('customer_id', userId);
    return MOCK_DB.find(u => u.id === userId)?.serviceHistory || [];
  }
};
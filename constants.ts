import { Customer, UserRole } from './types';

// Mock Data for the prototype
export const MOCK_DB: Customer[] = [
  {
    id: '1',
    name: 'João da Silva',
    cpf: '123.456.789-00',
    vehicle: {
      model: 'Ford Ka 1.0 SE',
      plate: 'ABC-1D23',
      year: '2019',
      color: 'Branco'
    },
    serviceHistory: [
      {
        id: 'os-101',
        date: '2023-11-10',
        summary: 'Troca de óleo',
        description: 'Troca de óleo + Lavagem completa',
        parts: ['Filtro Fram PH295', 'Óleo 5w30 Sintético'],
        totalValue: 180.00,
        status: 'Concluído'
      },
      {
        id: 'os-102',
        date: '2023-11-05',
        summary: 'Lavagem Completa',
        description: 'Lavagem externa, aspiração interna e cera.',
        parts: [],
        totalValue: 50.00,
        status: 'Concluído'
      },
      {
        id: 'os-103',
        date: '2023-10-20',
        summary: 'Polimento',
        description: 'Polimento técnico de pintura.',
        parts: ['Cera Carnaúba'],
        totalValue: 350.00,
        status: 'Concluído'
      }
    ],
    recommendations: [
      {
        id: 'rec-1',
        title: 'Troca de óleo',
        description: 'Prevista para 02/03/2024 ou 10.000km',
        status: 'Previsto',
        dueDate: '02/03/2024'
      },
      {
        id: 'rec-2',
        title: 'Higienização interna',
        description: 'Recomendada devido ao tempo da última limpeza profunda.',
        status: 'Recomendada'
      },
      {
        id: 'rec-3',
        title: 'Alinhamento',
        description: 'Verificar alinhamento e balanceamento preventivo.',
        status: 'Previsto'
      },
      {
        id: 'rec-4',
        title: 'Revisão geral',
        description: 'Revisão de 50.000km.',
        status: 'Previsto',
        dueDate: 'Daqui 30 dias'
      }
    ]
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    cpf: '111.222.333-44',
    vehicle: {
      model: 'Honda Civic Touring',
      plate: 'XYZ-9988',
      year: '2021',
      color: 'Preto'
    },
    serviceHistory: [],
    recommendations: []
  }
];

export const ADMIN_CREDENTIALS = {
  cpf: 'admin',
  plate: 'admin'
};
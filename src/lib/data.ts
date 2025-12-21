import { z } from 'zod'

// Mock Data Types
export interface Driver {
  id: string
  fullName: string
  whatsapp: string
  vehicleType: 'Fiorino' | 'Van' | 'HR' | '3/4' | 'Toco' | 'Truck' | 'Carreta'
  bodyType: string
  capacityPallets: number
  regions: string[]
  status: 'Pending' | 'Verified' | 'Rejected'
  integrationStatus: 'Pending' | 'Sent' | 'Error'
  registeredAt: Date
  notes?: string
}

export interface Stat {
  label: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  icon?: string
}

export interface LogEntry {
  id: string
  timestamp: Date
  method: 'POST' | 'GET' | 'WEBHOOK'
  endpoint: string
  status: number
  payload: object
}

// Mock Database
export const MOCK_DRIVERS: Driver[] = [
  {
    id: 'DRV-001',
    fullName: 'Carlos Silva',
    whatsapp: '+55 (11) 99876-5432',
    vehicleType: 'Fiorino',
    bodyType: 'Baú',
    capacityPallets: 2,
    regions: ['São Paulo - SP', 'Guarulhos - SP'],
    status: 'Verified',
    integrationStatus: 'Sent',
    registeredAt: new Date(new Date().setDate(new Date().getDate() - 1)),
    notes: 'Disponível finais de semana',
  },
  {
    id: 'DRV-002',
    fullName: 'Ana Santos',
    whatsapp: '+55 (21) 98765-4321',
    vehicleType: 'Van',
    bodyType: 'Refrigerado',
    capacityPallets: 4,
    regions: ['Rio de Janeiro - RJ'],
    status: 'Pending',
    integrationStatus: 'Pending',
    registeredAt: new Date(new Date().setHours(new Date().getHours() - 4)),
  },
  {
    id: 'DRV-003',
    fullName: 'Roberto Oliveira',
    whatsapp: '+55 (31) 91234-5678',
    vehicleType: 'Truck',
    bodyType: 'Sider',
    capacityPallets: 12,
    regions: ['Belo Horizonte - MG', 'Contagem - MG'],
    status: 'Verified',
    integrationStatus: 'Error',
    registeredAt: new Date(new Date().setHours(new Date().getHours() - 2)),
  },
  {
    id: 'DRV-004',
    fullName: 'Mariana Costa',
    whatsapp: '+55 (41) 99999-8888',
    vehicleType: '3/4',
    bodyType: 'Grade Baixa',
    capacityPallets: 6,
    regions: ['Curitiba - PR'],
    status: 'Pending',
    integrationStatus: 'Sent',
    registeredAt: new Date(),
  },
  {
    id: 'DRV-005',
    fullName: 'Pedro Alves',
    whatsapp: '+55 (11) 97777-6666',
    vehicleType: 'Toco',
    bodyType: 'Baú',
    capacityPallets: 8,
    regions: ['Osasco - SP'],
    status: 'Rejected',
    integrationStatus: 'Sent',
    registeredAt: new Date(new Date().setDate(new Date().getDate() - 3)),
  },
]

export const MOCK_LOGS: LogEntry[] = [
  {
    id: 'LOG-1023',
    timestamp: new Date(),
    method: 'WEBHOOK',
    endpoint: '/api/v1/drivers',
    status: 200,
    payload: { event: 'driver_registered', id: 'DRV-004' },
  },
  {
    id: 'LOG-1022',
    timestamp: new Date(new Date().setMinutes(new Date().getMinutes() - 15)),
    method: 'POST',
    endpoint: 'https://api.smartzap.com/send',
    status: 500,
    payload: { to: '+5531912345678', template: 'welcome_driver' },
  },
  {
    id: 'LOG-1021',
    timestamp: new Date(new Date().setMinutes(new Date().getMinutes() - 45)),
    method: 'POST',
    endpoint: 'https://api.smartzap.com/send',
    status: 200,
    payload: { to: '+5521987654321', template: 'welcome_driver' },
  },
]

export const VEHICLE_OPTIONS = [
  { type: 'Fiorino', bodies: ['Baú', 'Refrigerado'] },
  { type: 'Van', bodies: ['Carga Seca', 'Refrigerado', 'Passageiro'] },
  { type: 'HR', bodies: ['Baú', 'Carroceria'] },
  { type: '3/4', bodies: ['Baú', 'Sider', 'Grade Baixa'] },
  { type: 'Toco', bodies: ['Baú', 'Sider', 'Grade Baixa', 'Graneleiro'] },
  { type: 'Truck', bodies: ['Baú', 'Sider', 'Grade Baixa', 'Graneleiro'] },
  {
    type: 'Carreta',
    bodies: ['Baú', 'Sider', 'Grade Baixa', 'Graneleiro', 'Porta Container'],
  },
]

export const REGIONS_OPTIONS = [
  'São Paulo - SP',
  'Guarulhos - SP',
  'Osasco - SP',
  'Rio de Janeiro - RJ',
  'Belo Horizonte - MG',
  'Curitiba - PR',
  'Campinas - SP',
  'Santos - SP',
]

// Zod Schemas
export const registrationSchema = z.object({
  fullName: z.string().min(3, 'Nome completo é obrigatório'),
  whatsapp: z
    .string()
    .min(14, 'WhatsApp inválido')
    .regex(/^\+55 \(\d{2}\) \d{5}-\d{4}$/, 'Formato: +55 (99) 99999-9999'),
  vehicleType: z.string().min(1, 'Selecione o tipo de veículo'),
  bodyType: z.string().min(1, 'Selecione o tipo de carroceria'),
  capacityPallets: z.coerce.number().min(0, 'Capacidade deve ser positiva'),
  regions: z.array(z.string()).min(1, 'Selecione pelo menos uma região'),
  notes: z.string().optional(),
  lgpdConsent: z
    .boolean()
    .refine((val) => val === true, 'Você deve aceitar os termos da LGPD'),
})

export type RegistrationFormValues = z.infer<typeof registrationSchema>

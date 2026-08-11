export type VehicleCategory = 'sedan' | 'suv' | 'van' | 'luxury'

export interface Vehicle {
  id: string
  name: string
  category: VehicleCategory
  seats: number
  pricePerDay: number
  withDriver: boolean
  selfDrive: boolean
  image: string
  features: string[]
  description: string
  descriptionZh: string
}

export const vehicles: Vehicle[] = [
  {
    id: 'v1',
    name: 'Toyota Prius Hybrid',
    category: 'sedan',
    seats: 5,
    pricePerDay: 6500,
    withDriver: true,
    selfDrive: true,
    image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=500&fit=crop&auto=format',
    features: ['AC', 'GPS', 'Bluetooth', 'USB Charging', 'Fuel Efficient'],
    description: 'Ideal for city travel and day trips. Excellent fuel economy.',
    descriptionZh: '适合城市出行和一日游，油耗低，经济实惠。',
  },
  {
    id: 'v2',
    name: 'Toyota Land Cruiser Prado',
    category: 'suv',
    seats: 7,
    pricePerDay: 18000,
    withDriver: true,
    selfDrive: false,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop&auto=format',
    features: ['4WD', 'AC', 'GPS', '7 Seats', 'Luggage Space', 'Off-Road Capable'],
    description: 'The premium choice for Sri Lanka highland and national park tours.',
    descriptionZh: '探索斯里兰卡高地和国家公园的不二之选。',
  },
  {
    id: 'v3',
    name: 'Toyota HiAce (14-Seat)',
    category: 'van',
    seats: 14,
    pricePerDay: 12000,
    withDriver: true,
    selfDrive: false,
    image: 'https://images.unsplash.com/photo-1650807486050-a142ea418b19?w=800&h=500&fit=crop&auto=format',
    features: ['AC', 'GPS', '14 Seats', 'Luggage Rack', 'USB Charging'],
    description: 'Perfect for group tours, corporate transfers, and pilgrimages.',
    descriptionZh: '非常适合团体旅游、公务出行和朝圣之旅。',
  },
  {
    id: 'v4',
    name: 'Mercedes-Benz E-Class',
    category: 'luxury',
    seats: 5,
    pricePerDay: 25000,
    withDriver: true,
    selfDrive: false,
    image: 'https://images.unsplash.com/photo-1567604804217-9be3addbd802?w=800&h=500&fit=crop&auto=format',
    features: ['AC', 'GPS', 'Leather Seats', 'Sunroof', 'WiFi Hotspot', 'Refreshments'],
    description: 'Executive comfort for business travel and VIP airport transfers.',
    descriptionZh: '为商务出行和贵宾接送提供行政级别的豪华享受。',
  },
  {
    id: 'v5',
    name: 'Toyota Corolla Cross',
    category: 'sedan',
    seats: 5,
    pricePerDay: 7500,
    withDriver: true,
    selfDrive: true,
    image: 'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=800&h=500&fit=crop&auto=format',
    features: ['AC', 'GPS', 'Backup Camera', 'Bluetooth', 'USB Charging'],
    description: 'Comfortable and spacious for families or small groups.',
    descriptionZh: '宽敞舒适，适合家庭出行或小型团队。',
  },
  {
    id: 'v6',
    name: 'Mitsubishi Montero Sport',
    category: 'suv',
    seats: 7,
    pricePerDay: 16000,
    withDriver: true,
    selfDrive: true,
    image: 'https://images.unsplash.com/photo-1566124436323-1bfc77e208f5?w=800&h=500&fit=crop&auto=format',
    features: ['4WD', 'AC', 'GPS', '7 Seats', 'Roof Rails', 'Android Auto'],
    description: 'Rugged and reliable for scenic highland and coastal routes.',
    descriptionZh: '坚固可靠，适合高地风景线和海岸路线探索。',
  },
]

export type QuoteStatus = 'new' | 'contacted' | 'quoted' | 'negotiating' | 'accepted' | 'confirmed' | 'rejected' | 'closed'

export interface QuoteRequest {
  id: string
  customer: string
  nationality: string
  vehicleName: string
  vehicleId: string
  pickupDate: string
  returnDate: string
  pickupLocation: string
  channel: 'wechat' | 'whatsapp' | 'email'
  channelId: string
  status: QuoteStatus
  quotedPrice?: number
  submittedAt: string
  notes?: string
}

export const adminQuotes: QuoteRequest[] = [
  {
    id: 'Q-2026-0081',
    customer: 'Chen Wei',
    nationality: 'Chinese',
    vehicleName: 'Toyota Land Cruiser Prado',
    vehicleId: 'v2',
    pickupDate: '2026-08-14',
    returnDate: '2026-08-21',
    pickupLocation: 'Bandaranaike International Airport',
    channel: 'wechat',
    channelId: 'chenwei_travel',
    status: 'new',
    submittedAt: '2026-08-11T08:14:00Z',
    notes: '7 passengers, need GPS in Chinese',
  },
  {
    id: 'Q-2026-0080',
    customer: 'Priya Jayawardena',
    nationality: 'Sri Lankan',
    vehicleName: 'Toyota HiAce (14-Seat)',
    vehicleId: 'v3',
    pickupDate: '2026-08-16',
    returnDate: '2026-08-18',
    pickupLocation: 'Colombo City Hotel',
    channel: 'whatsapp',
    channelId: '+94771234567',
    status: 'quoted',
    quotedPrice: 38000,
    submittedAt: '2026-08-10T14:30:00Z',
    notes: 'Corporate team outing, 12 people',
  },
  {
    id: 'Q-2026-0079',
    customer: 'Liu Fang',
    nationality: 'Chinese',
    vehicleName: 'Mercedes-Benz E-Class',
    vehicleId: 'v4',
    pickupDate: '2026-08-12',
    returnDate: '2026-08-12',
    pickupLocation: 'Colombo Marriott Hotel',
    channel: 'wechat',
    channelId: 'liufang_sh',
    status: 'confirmed',
    quotedPrice: 25000,
    submittedAt: '2026-08-09T10:00:00Z',
    notes: 'Business client, VIP transfer to Galle',
  },
  {
    id: 'Q-2026-0078',
    customer: 'Kamil Rasheed',
    nationality: 'Sri Lankan',
    vehicleName: 'Mitsubishi Montero Sport',
    vehicleId: 'v6',
    pickupDate: '2026-08-20',
    returnDate: '2026-08-24',
    pickupLocation: 'Kandy City Center',
    channel: 'email',
    channelId: 'kamil@example.com',
    status: 'negotiating',
    quotedPrice: 64000,
    submittedAt: '2026-08-08T09:15:00Z',
    notes: 'Wants self-drive, highland route',
  },
  {
    id: 'Q-2026-0077',
    customer: 'Wang Xiaoming',
    nationality: 'Chinese',
    vehicleName: 'Toyota Prius Hybrid',
    vehicleId: 'v1',
    pickupDate: '2026-08-13',
    returnDate: '2026-08-17',
    pickupLocation: 'Bandaranaike International Airport',
    channel: 'wechat',
    channelId: 'wangxm_2026',
    status: 'accepted',
    quotedPrice: 26000,
    submittedAt: '2026-08-07T16:45:00Z',
  },
]

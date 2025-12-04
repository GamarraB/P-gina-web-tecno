
import { Product, RepairService, PaymentMethod } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Laptop HP Pavilion 15',
    description: 'Laptop HP Pavilion 15.6" Intel Core i5 11va Gen, 8GB RAM, 512GB SSD',
    price: 2499,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    stock: 5,
    brand: 'HP',
    specs: ['Intel Core i5-1135G7', '8GB DDR4', '512GB SSD', 'Windows 11'],
    discount: 15
  },
  {
    id: '2',
    name: 'MacBook Air M2',
    description: 'MacBook Air 13" con chip M2, 8GB RAM, 256GB SSD',
    price: 5999,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    stock: 3,
    brand: 'Apple',
    specs: ['Apple M2', '8GB RAM', '256GB SSD', 'macOS Ventura'],
    discount: 10
  },
  {
    id: '3',
    name: 'iPhone 14 Pro',
    description: 'iPhone 14 Pro 128GB, Pantalla Super Retina XDR',
    price: 4799,
    category: 'smartphones',
    image: 'https://images.unsplash.com/photo-1678652197950-91e3f0f3b6f4?w=500',
    stock: 8,
    brand: 'Apple',
    specs: ['A16 Bionic', '128GB', 'Cámara 48MP', 'iOS 17'],
    discount: 20
  },
  {
    id: '4',
    name: 'Samsung Galaxy S23',
    description: 'Samsung Galaxy S23 256GB, Pantalla AMOLED 6.1"',
    price: 3299,
    category: 'smartphones',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    stock: 6,
    brand: 'Samsung',
    specs: ['Snapdragon 8 Gen 2', '256GB', 'Cámara 50MP', 'Android 14'],
    discount: 25
  },
  {
    id: '5',
    name: 'Mouse Logitech MX Master 3',
    description: 'Mouse inalámbrico ergonómico para productividad',
    price: 399,
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    stock: 15,
    brand: 'Logitech',
    specs: ['Bluetooth', 'USB-C', '7 botones programables', 'Batería 70 días']
  },
  {
    id: '6',
    name: 'Teclado Mecánico Keychron K2',
    description: 'Teclado mecánico inalámbrico 75% con switches Gateron',
    price: 449,
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    stock: 10,
    brand: 'Keychron',
    specs: ['Bluetooth 5.1', 'RGB', 'Hot-swappable', 'Batería 4000mAh']
  },
  {
    id: '7',
    name: 'Monitor LG UltraWide 29"',
    description: 'Monitor LG 29" UltraWide Full HD IPS',
    price: 899,
    category: 'monitores',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    stock: 4,
    brand: 'LG',
    specs: ['2560x1080', 'IPS', '75Hz', 'HDR10']
  },
  {
    id: '8',
    name: 'Auriculares Sony WH-1000XM5',
    description: 'Auriculares inalámbricos con cancelación de ruido premium',
    price: 1299,
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500',
    stock: 7,
    brand: 'Sony',
    specs: ['Bluetooth 5.2', 'ANC', 'Batería 30h', 'Hi-Res Audio']
  },
  {
    id: '9',
    name: 'Cargador Anker PowerPort III 65W',
    description: 'Cargador rápido USB-C con tecnología GaN, compacto y potente',
    price: 129,
    category: 'cargadores',
    image: 'https://images.unsplash.com/photo-1591290619762-c588f7e8e86f?w=600',
    stock: 20,
    brand: 'Anker',
    specs: ['65W Power Delivery', 'USB-C', 'Tecnología GaN', 'Protección múltiple']
  },
  {
    id: '10',
    name: 'Cargador Inalámbrico Belkin 15W',
    description: 'Base de carga inalámbrica rápida compatible con iPhone y Android',
    price: 89,
    category: 'cargadores',
    image: 'https://images.unsplash.com/photo-1591290619762-c588f7e8e86f?w=800',
    stock: 15,
    brand: 'Belkin',
    specs: ['15W Fast Charge', 'Qi Compatible', 'LED indicador', 'Antideslizante']
  },
  {
    id: '11',
    name: 'Cable USB-C a Lightning 2m',
    description: 'Cable certificado MFi para carga rápida de dispositivos Apple',
    price: 59,
    category: 'cargadores',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800',
    stock: 30,
    brand: 'Apple',
    specs: ['Certificado MFi', '2 metros', 'USB-C a Lightning', 'Carga rápida 20W']
  },
  {
    id: '12',
    name: 'Mica Protectora iPhone 14 Pro',
    description: 'Mica de vidrio templado 9H con protección anti-rayones',
    price: 39,
    category: 'protectores',
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500',
    stock: 50,
    brand: 'Spigen',
    specs: ['Vidrio templado 9H', 'Anti-rayones', 'Fácil instalación', 'Ultra transparente']
  },
  {
    id: '13',
    name: 'Mica Protectora Samsung Galaxy S23',
    description: 'Protector de pantalla curvo con cobertura total',
    price: 45,
    category: 'protectores',
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500',
    stock: 40,
    brand: 'Whitestone',
    specs: ['Cobertura total', 'Adhesivo líquido', 'Compatible con huella', 'Dureza 9H']
  },
  {
    id: '14',
    name: 'Case Protector iPhone 14 Pro Max',
    description: 'Funda protectora de grado militar con absorción de impactos',
    price: 79,
    category: 'protectores',
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500',
    stock: 25,
    brand: 'OtterBox',
    specs: ['Grado militar', 'Anti-impactos', 'Bordes elevados', 'Agarre antideslizante']
  },
  {
    id: '15',
    name: 'Case Protector Samsung Galaxy S23',
    description: 'Funda transparente con protección reforzada en esquinas',
    price: 65,
    category: 'protectores',
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500',
    stock: 30,
    brand: 'Spigen',
    specs: ['Transparente', 'Air Cushion', 'Anti-amarillamiento', 'Certificado militar']
  },
  {
    id: '16',
    name: 'Protector de Cámara iPhone 14 Pro',
    description: 'Protector de vidrio templado para lentes de cámara',
    price: 29,
    category: 'protectores',
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500',
    stock: 45,
    brand: 'ESR',
    specs: ['Vidrio templado', 'No afecta fotos', 'Fácil instalación', 'Pack de 2 unidades']
  },
  {
    id: '17',
    name: 'Cargador Portátil Anker 20000mAh',
    description: 'Power bank de alta capacidad con carga rápida bidireccional',
    price: 159,
    category: 'cargadores',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    stock: 18,
    brand: 'Anker',
    specs: ['20000mAh', 'USB-C PD 18W', 'Dual USB-A', 'Pantalla LED']
  },
  {
    id: '18',
    name: 'Cargador de Auto Dual USB-C 60W',
    description: 'Cargador vehicular con dos puertos USB-C de carga rápida',
    price: 69,
    category: 'cargadores',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    stock: 22,
    brand: 'Belkin',
    specs: ['60W total', 'Dual USB-C', 'PD 3.0', 'Protección contra sobrecarga']
  }
];

export const repairServices: RepairService[] = [
  {
    id: 'r1',
    name: 'Cambio de Pantalla - Smartphone',
    description: 'Reemplazo de pantalla LCD/OLED para smartphones',
    estimatedPrice: 350,
    estimatedTime: '2-3 horas',
    category: 'smartphones'
  },
  {
    id: 'r2',
    name: 'Cambio de Batería - iPhone',
    description: 'Reemplazo de batería original para iPhone',
    estimatedPrice: 180,
    estimatedTime: '1 hora',
    category: 'smartphones'
  },
  {
    id: 'r3',
    name: 'Limpieza y Mantenimiento - Laptop',
    description: 'Limpieza profunda, cambio de pasta térmica y optimización',
    estimatedPrice: 120,
    estimatedTime: '4-6 horas',
    category: 'laptops'
  },
  {
    id: 'r4',
    name: 'Cambio de Disco Duro a SSD',
    description: 'Upgrade de HDD a SSD con clonación de datos',
    estimatedPrice: 250,
    estimatedTime: '1 día',
    category: 'laptops'
  },
  {
    id: 'r5',
    name: 'Reparación de Puerto de Carga',
    description: 'Reparación o reemplazo de puerto de carga',
    estimatedPrice: 150,
    estimatedTime: '3-4 horas',
    category: 'smartphones'
  },
  {
    id: 'r6',
    name: 'Recuperación de Datos',
    description: 'Recuperación de datos de discos dañados',
    estimatedPrice: 400,
    estimatedTime: '2-5 días',
    category: 'laptops'
  }
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'yape',
    name: 'Yape',
    type: 'yape',
    icon: '📱',
    details: '999 888 777'
  },
  {
    id: 'plin',
    name: 'Plin',
    type: 'plin',
    icon: '💳',
    details: '999 888 777'
  },
  {
    id: 'bcp',
    name: 'BCP',
    type: 'bank_transfer',
    icon: '🏦',
    details: 'Cuenta: 194-12345678-0-99'
  },
  {
    id: 'interbank',
    name: 'Interbank',
    type: 'bank_transfer',
    icon: '🏦',
    details: 'Cuenta: 200-12345678901'
  },
  {
    id: 'cash',
    name: 'Efectivo',
    type: 'cash',
    icon: '💵',
    details: 'Pago en tienda'
  }
];

export const categories = [
  { id: 'all', name: 'Todos', icon: '🛍️' },
  { id: 'laptops', name: 'Laptops', icon: '💻' },
  { id: 'smartphones', name: 'Smartphones', icon: '📱' },
  { id: 'accesorios', name: 'Accesorios', icon: '⌨️' },
  { id: 'monitores', name: 'Monitores', icon: '🖥️' },
  { id: 'cargadores', name: 'Cargadores', icon: '🔌' },
  { id: 'protectores', name: 'Protectores', icon: '🛡️' }
];

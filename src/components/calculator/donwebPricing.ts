// Precios de DonWeb Cloud Server (Argentina - Pesos sin IVA)
// Estos precios son aproximados y deben actualizarse según la web de DonWeb
// Fuente: https://donweb.com/es-ar/cloud-server-vps

export interface DonWebPlan {
  vcpu: number;
  ram: number; // GB
  storage: number; // GB
  transfer: number; // TB
  precioBase: number; // ARS mensual sin IVA
}

// Precios base por recurso (estimados según configurador DonWeb dic 2024)
export const DONWEB_PRICING = {
  // Precio base mínimo del servidor
  basePrice: 4277,
  
  // Precio por vCPU adicional (aproximado)
  perVcpu: 1500,
  
  // Precio por GB de RAM adicional (aproximado)
  perRamGb: 800,
  
  // Precio por 10GB de Storage adicional (aproximado)
  perStorage10Gb: 300,
  
  // Precio por TB de transferencia adicional (aproximado)
  perTransferTb: 500,
  
  // IVA Argentina
  iva: 0.21,
};

// Planes predefinidos de DonWeb (aproximados - dic 2024)
// Precios en ARS sin IVA - verificar en https://donweb.com/es-ar/cloud-server-vps
export const DONWEB_PLANS: DonWebPlan[] = [
  // Planes básicos (1 vCPU)
  { vcpu: 1, ram: 1, storage: 10, transfer: 1, precioBase: 4277 },
  { vcpu: 1, ram: 1, storage: 20, transfer: 1, precioBase: 4800 },
  { vcpu: 1, ram: 2, storage: 20, transfer: 1, precioBase: 5500 },
  { vcpu: 1, ram: 2, storage: 40, transfer: 1, precioBase: 6200 },
  
  // Planes intermedios (2 vCPU)
  { vcpu: 2, ram: 2, storage: 40, transfer: 1, precioBase: 7500 },
  { vcpu: 2, ram: 2, storage: 60, transfer: 1, precioBase: 8200 },
  { vcpu: 2, ram: 4, storage: 60, transfer: 1, precioBase: 10000 },
  { vcpu: 2, ram: 4, storage: 80, transfer: 2, precioBase: 11000 },
  { vcpu: 2, ram: 4, storage: 100, transfer: 2, precioBase: 12000 },
  
  // Planes avanzados (4 vCPU)
  { vcpu: 4, ram: 4, storage: 80, transfer: 2, precioBase: 13000 },
  { vcpu: 4, ram: 4, storage: 120, transfer: 2, precioBase: 14500 },
  { vcpu: 4, ram: 8, storage: 120, transfer: 2, precioBase: 18000 },
  { vcpu: 4, ram: 8, storage: 160, transfer: 2, precioBase: 20000 },
  { vcpu: 4, ram: 8, storage: 200, transfer: 3, precioBase: 22000 },
  
  // Planes profesionales (8 vCPU)
  { vcpu: 8, ram: 8, storage: 160, transfer: 3, precioBase: 25000 },
  { vcpu: 8, ram: 16, storage: 200, transfer: 3, precioBase: 30000 },
  { vcpu: 8, ram: 16, storage: 240, transfer: 3, precioBase: 33000 },
  { vcpu: 8, ram: 16, storage: 320, transfer: 4, precioBase: 38000 },
  { vcpu: 8, ram: 32, storage: 320, transfer: 5, precioBase: 45000 },
  
  // Planes enterprise (16 vCPU)
  { vcpu: 16, ram: 32, storage: 320, transfer: 5, precioBase: 55000 },
  { vcpu: 16, ram: 32, storage: 400, transfer: 5, precioBase: 62000 },
  { vcpu: 16, ram: 48, storage: 400, transfer: 8, precioBase: 75000 },
  { vcpu: 16, ram: 64, storage: 480, transfer: 10, precioBase: 90000 },
];

// Calcula el precio del servidor basado en los recursos
export const calcularPrecioServidor = (
  ram: number,
  storage: number,
  transfer: number
): { precioSinIva: number; precioConIva: number; planSugerido: DonWebPlan | null } => {
  // Buscar el plan que mejor se ajuste a los recursos necesarios
  const planSugerido = DONWEB_PLANS.find(
    plan => plan.ram >= ram && plan.storage >= storage && plan.transfer >= transfer
  ) || DONWEB_PLANS[DONWEB_PLANS.length - 1];

  const precioSinIva = planSugerido.precioBase;
  const precioConIva = Math.round(precioSinIva * (1 + DONWEB_PRICING.iva));

  return { precioSinIva, precioConIva, planSugerido };
};

// Calcula el precio personalizado basado en recursos específicos
export const calcularPrecioCustom = (
  vcpu: number,
  ram: number,
  storage: number,
  transfer: number
): { precioSinIva: number; precioConIva: number } => {
  const { basePrice, perVcpu, perRamGb, perStorage10Gb, perTransferTb, iva } = DONWEB_PRICING;
  
  // Cálculo basado en recursos (mínimo 1 vCPU, 1GB RAM, 10GB storage, 1TB transfer)
  const vcpuExtra = Math.max(0, vcpu - 1);
  const ramExtra = Math.max(0, ram - 1);
  const storageExtra = Math.max(0, Math.floor((storage - 10) / 10));
  const transferExtra = Math.max(0, transfer - 1);
  
  const precioSinIva = basePrice + 
    (vcpuExtra * perVcpu) + 
    (ramExtra * perRamGb) + 
    (storageExtra * perStorage10Gb) + 
    (transferExtra * perTransferTb);
  
  const precioConIva = Math.round(precioSinIva * (1 + iva));
  
  return { precioSinIva, precioConIva };
};

// Encuentra el plan más económico que soporte X clientes
export const encontrarPlanParaClientes = (
  clientes: number,
  ramPorCliente: number,
  storagePorCliente: number,
  gbTransferPorCliente: number
): { plan: DonWebPlan; precioConIva: number } | null => {
  const ramNecesaria = clientes * ramPorCliente;
  const storageNecesario = clientes * storagePorCliente;
  const transferNecesaria = (clientes * gbTransferPorCliente) / 1024; // Convertir GB a TB
  
  const plan = DONWEB_PLANS.find(
    p => p.ram >= ramNecesaria && p.storage >= storageNecesario && p.transfer >= transferNecesaria
  );
  
  if (!plan) return null;
  
  return {
    plan,
    precioConIva: Math.round(plan.precioBase * (1 + DONWEB_PRICING.iva))
  };
};

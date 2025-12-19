import { useState, useMemo, useEffect } from 'react';
import { CostosCard } from './CostosCard';
import { CapacidadCard } from './CapacidadCard';
import { TraficoCard } from './TraficoCard';
import { SimuladorCard } from './SimuladorCard';
import { EscenariosTable } from './EscenariosTable';
import { calcularPrecioServidor, DONWEB_PLANS, type DonWebPlan } from './donwebPricing';

export interface CostosState {
  servidor: number;
  dominio: number;
  ssl: number;
  backup: number;
  otros: number;
}

export interface CapacidadState {
  vcpu: number;
  ramTotal: number;
  ramPorCliente: number;
  storageTotal: number;
  storagePorCliente: number;
  transferTotal: number; // TB
  margenSeguridad: number;
}

export interface TraficoState {
  bandwidthTotal: number;
  costoBandwidthExtra: number;
  visitasPorClienteDia: number;
  mbPorVisita: number;
  requestsPorVisita: number;
}

export const CostCalculator = () => {
  const [costos, setCostos] = useState<CostosState>({
    servidor: 15000,
    dominio: 500,
    ssl: 0,
    backup: 0,
    otros: 0,
  });

  const [capacidad, setCapacidad] = useState<CapacidadState>({
    vcpu: 2,
    ramTotal: 4,
    ramPorCliente: 0.08,
    storageTotal: 80,
    storagePorCliente: 0.3,
    transferTotal: 2, // TB
    margenSeguridad: 70,
  });

  const [planDonWeb, setPlanDonWeb] = useState<DonWebPlan | null>(null);
  const [usarPrecioAutomatico, setUsarPrecioAutomatico] = useState(true);

  // Calcular precio del servidor basado en capacidad seleccionada
  const precioDonWeb = useMemo(() => {
    return calcularPrecioServidor(
      capacidad.ramTotal,
      capacidad.storageTotal,
      capacidad.transferTotal
    );
  }, [capacidad.ramTotal, capacidad.storageTotal, capacidad.transferTotal]);

  // Actualizar costo del servidor cuando cambia el precio de DonWeb
  useEffect(() => {
    if (usarPrecioAutomatico && precioDonWeb.planSugerido) {
      setPlanDonWeb(precioDonWeb.planSugerido);
      setCostos(prev => ({ ...prev, servidor: precioDonWeb.precioConIva }));
    }
  }, [precioDonWeb, usarPrecioAutomatico]);

  // Sincronizar Transferencia del Servidor (TB) con Bandwidth Total (GB)
  useEffect(() => {
    setTrafico(prev => ({
      ...prev,
      bandwidthTotal: capacidad.transferTotal * 1024
    }));
  }, [capacidad.transferTotal]);

  const [trafico, setTrafico] = useState<TraficoState>({
    bandwidthTotal: 1000,
    costoBandwidthExtra: 50,
    visitasPorClienteDia: 100,
    mbPorVisita: 2,
    requestsPorVisita: 15,
  });

  const [clientesActuales, setClientesActuales] = useState(10);
  // Estado para el margen de ganancia deseado (200% = x3)
  const [margenPorcentaje, setMargenPorcentaje] = useState(200);

  const calculos = useMemo(() => {
    const totalCostoFijo = costos.servidor + costos.dominio + costos.ssl + costos.backup + costos.otros;
    
    const maxRam = Math.floor(capacidad.ramTotal / capacidad.ramPorCliente);
    const maxStorage = Math.floor(capacidad.storageTotal / capacidad.storagePorCliente);
    
    const visitasPorClienteMes = trafico.visitasPorClienteDia * 30;
    const mbPorClienteMes = visitasPorClienteMes * trafico.mbPorVisita;
    const gbPorClienteMes = mbPorClienteMes / 1024;
    const requestsPorClienteMes = visitasPorClienteMes * trafico.requestsPorVisita;
    const maxBandwidth = Math.floor(trafico.bandwidthTotal / gbPorClienteMes);
    
    const margen = capacidad.margenSeguridad / 100;
    const capacidadReal = Math.floor(Math.min(maxRam, maxStorage, maxBandwidth) * margen);
    
    const costoUnitario = totalCostoFijo / clientesActuales;
    const costoMarginal = totalCostoFijo / capacidadReal;
    const porcentajeCapacidad = clientesActuales / capacidadReal;
    const clientesDisponibles = capacidadReal - clientesActuales;
    const porcentajeBandwidth = (clientesActuales * gbPorClienteMes) / trafico.bandwidthTotal;

    return {
      totalCostoFijo,
      maxRam,
      maxStorage,
      maxBandwidth,
      gbPorClienteMes,
      requestsPorClienteMes,
      capacidadReal,
      costoUnitario,
      costoMarginal,
      porcentajeCapacidad,
      clientesDisponibles,
      porcentajeBandwidth,
    };
  }, [costos, capacidad, trafico, clientesActuales]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            📊 Calculadora de Costo Unitario
          </h1>
          <p className="text-slate-400 mt-2">Plataforma SaaS para Restaurantes y Bares</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CostosCard 
            costos={costos} 
            setCostos={setCostos} 
            totalCostoFijo={calculos.totalCostoFijo}
            planDonWeb={planDonWeb}
            precioDonWeb={precioDonWeb}
            usarPrecioAutomatico={usarPrecioAutomatico}
            setUsarPrecioAutomatico={setUsarPrecioAutomatico}
            planesDisponibles={DONWEB_PLANS}
            setCapacidad={setCapacidad}
          />
          <CapacidadCard 
            capacidad={capacidad} 
            setCapacidad={setCapacidad} 
            maxRam={calculos.maxRam}
            maxStorage={calculos.maxStorage}
            capacidadReal={calculos.capacidadReal}
            planDonWeb={planDonWeb}
          />
          <TraficoCard 
            trafico={trafico} 
            setTrafico={setTrafico}
            gbPorClienteMes={calculos.gbPorClienteMes}
            maxBandwidth={calculos.maxBandwidth}
            requestsPorClienteMes={calculos.requestsPorClienteMes}
            porcentajeBandwidth={calculos.porcentajeBandwidth}
            clientesActuales={clientesActuales}
          />
          <SimuladorCard 
            clientesActuales={clientesActuales}
            setClientesActuales={setClientesActuales}
            costoUnitario={calculos.costoUnitario}
            costoMarginal={calculos.costoMarginal}
            porcentajeCapacidad={calculos.porcentajeCapacidad}
            clientesDisponibles={calculos.clientesDisponibles}
            margenPorcentaje={margenPorcentaje}
            setMargenPorcentaje={setMargenPorcentaje}
          />
        </div>

        <div className="mt-6">
          <EscenariosTable 
            totalCostoFijo={calculos.totalCostoFijo} 
            capacidadReal={calculos.capacidadReal} 
            margenPorcentaje={margenPorcentaje}
            clientesActuales={clientesActuales}
          />
        </div>

        <footer className="text-center mt-10 text-slate-500 text-sm">
          <p>Calculadora para RestoCard - Plataforma de Cartas Digitales</p>
        </footer>
      </div>
    </div>
  );
};

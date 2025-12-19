import type { CostosState, CapacidadState } from './CostCalculator';
import type { DonWebPlan } from './donwebPricing';
import { formatCurrency } from './utils';

interface Props {
  costos: CostosState;
  setCostos: React.Dispatch<React.SetStateAction<CostosState>>;
  totalCostoFijo: number;
  planDonWeb: DonWebPlan | null;
  precioDonWeb: { precioSinIva: number; precioConIva: number; planSugerido: DonWebPlan | null };
  usarPrecioAutomatico: boolean;
  setUsarPrecioAutomatico: React.Dispatch<React.SetStateAction<boolean>>;
  planesDisponibles: DonWebPlan[];
  setCapacidad: React.Dispatch<React.SetStateAction<CapacidadState>>;
}

export const CostosCard = ({ 
  costos, 
  setCostos, 
  totalCostoFijo,
  planDonWeb,
  precioDonWeb,
  usarPrecioAutomatico,
  setUsarPrecioAutomatico,
  planesDisponibles,
  setCapacidad
}: Props) => {
  const handleChange = (field: keyof CostosState, value: string) => {
    setCostos(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  const handleServidorChange = (value: string) => {
    setUsarPrecioAutomatico(false);
    handleChange('servidor', value);
  };

  const handlePlanSelect = (plan: DonWebPlan) => {
    setUsarPrecioAutomatico(false);
    setCostos(prev => ({ ...prev, servidor: Math.round(plan.precioBase * 1.21) }));
    // Actualizar también los valores de capacidad del servidor
    setCapacidad(prev => ({
      ...prev,
      vcpu: plan.vcpu,
      ramTotal: plan.ram,
      storageTotal: plan.storage,
      transferTotal: plan.transfer,
    }));
  };

  return (
    <section className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
      <h2 className="text-xl font-semibold text-cyan-400 mb-5">💰 Costos Fijos Mensuales</h2>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-slate-400 text-sm">Servidor Cloud DonWeb ($)</label>
            <label className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer">
              <input
                type="checkbox"
                checked={usarPrecioAutomatico}
                onChange={(e) => setUsarPrecioAutomatico(e.target.checked)}
                className="w-4 h-4 rounded bg-white/10 border-white/20 text-cyan-500 focus:ring-cyan-500/20"
              />
              Auto (según capacidad)
            </label>
          </div>
          <input
            type="number"
            value={costos.servidor}
            onChange={(e) => handleServidorChange(e.target.value)}
            disabled={usarPrecioAutomatico}
            className={`w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all ${usarPrecioAutomatico ? 'opacity-60 cursor-not-allowed' : ''}`}
          />
          
          {planDonWeb && usarPrecioAutomatico && (
            <div className="mt-2 p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <p className="text-xs text-cyan-300 font-medium mb-1">Plan sugerido DonWeb:</p>
              <p className="text-sm text-white">
                {planDonWeb.vcpu} vCPU • {planDonWeb.ram}GB RAM • {planDonWeb.storage}GB Storage • {planDonWeb.transfer}TB Transfer
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {formatCurrency(precioDonWeb.precioSinIva)} + IVA = <span className="text-emerald-400 font-medium">{formatCurrency(precioDonWeb.precioConIva)}</span>
              </p>
            </div>
          )}

          {!usarPrecioAutomatico && (
            <div className="mt-2">
              <p className="text-xs text-slate-500 mb-2">Seleccionar plan predefinido:</p>
              <select
                onChange={(e) => {
                  const plan = planesDisponibles[parseInt(e.target.value)];
                  if (plan) handlePlanSelect(plan);
                }}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
              >
                <option value="" className="bg-slate-800">-- Seleccionar plan --</option>
                <optgroup label="Básicos (1 vCPU)" className="bg-slate-800">
                  {planesDisponibles.filter(p => p.vcpu === 1).map((plan, idx) => (
                    <option key={`1-${idx}`} value={planesDisponibles.indexOf(plan)} className="bg-slate-800">
                      {plan.vcpu} vCPU | {plan.ram}GB RAM | {plan.storage}GB SSD | {plan.transfer}TB - ${plan.precioBase.toLocaleString('es-AR')}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Intermedios (2 vCPU)" className="bg-slate-800">
                  {planesDisponibles.filter(p => p.vcpu === 2).map((plan, idx) => (
                    <option key={`2-${idx}`} value={planesDisponibles.indexOf(plan)} className="bg-slate-800">
                      {plan.vcpu} vCPU | {plan.ram}GB RAM | {plan.storage}GB SSD | {plan.transfer}TB - ${plan.precioBase.toLocaleString('es-AR')}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Avanzados (4 vCPU)" className="bg-slate-800">
                  {planesDisponibles.filter(p => p.vcpu === 4).map((plan, idx) => (
                    <option key={`4-${idx}`} value={planesDisponibles.indexOf(plan)} className="bg-slate-800">
                      {plan.vcpu} vCPU | {plan.ram}GB RAM | {plan.storage}GB SSD | {plan.transfer}TB - ${plan.precioBase.toLocaleString('es-AR')}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Profesionales (8 vCPU)" className="bg-slate-800">
                  {planesDisponibles.filter(p => p.vcpu === 8).map((plan, idx) => (
                    <option key={`8-${idx}`} value={planesDisponibles.indexOf(plan)} className="bg-slate-800">
                      {plan.vcpu} vCPU | {plan.ram}GB RAM | {plan.storage}GB SSD | {plan.transfer}TB - ${plan.precioBase.toLocaleString('es-AR')}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Enterprise (16 vCPU)" className="bg-slate-800">
                  {planesDisponibles.filter(p => p.vcpu === 16).map((plan, idx) => (
                    <option key={`16-${idx}`} value={planesDisponibles.indexOf(plan)} className="bg-slate-800">
                      {plan.vcpu} vCPU | {plan.ram}GB RAM | {plan.storage}GB SSD | {plan.transfer}TB - ${plan.precioBase.toLocaleString('es-AR')}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          )}
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">Dominio mensualizado ($)</label>
          <input
            type="number"
            value={costos.dominio}
            onChange={(e) => handleChange('dominio', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">SSL/Certificados ($)</label>
          <input
            type="number"
            value={costos.ssl}
            onChange={(e) => handleChange('ssl', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">Backup adicional ($)</label>
          <input
            type="number"
            value={costos.backup}
            onChange={(e) => handleChange('backup', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">Otros costos ($)</label>
          <input
            type="number"
            value={costos.otros}
            onChange={(e) => handleChange('otros', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-xl flex justify-between items-center">
        <span className="font-medium">Total Costo Fijo:</span>
        <span className="text-2xl font-bold text-emerald-400">{formatCurrency(totalCostoFijo)}</span>
      </div>
    </section>
  );
};

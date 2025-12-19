import type { CapacidadState } from './CostCalculator';
import type { DonWebPlan } from './donwebPricing';
import { Tooltip } from './Tooltip';

interface Props {
  capacidad: CapacidadState;
  setCapacidad: React.Dispatch<React.SetStateAction<CapacidadState>>;
  maxRam: number;
  maxStorage: number;
  capacidadReal: number;
  planDonWeb: DonWebPlan | null;
}

export const CapacidadCard = ({ capacidad, setCapacidad, maxRam, maxStorage, capacidadReal, planDonWeb }: Props) => {
  const handleChange = (field: keyof CapacidadState, value: string) => {
    setCapacidad(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  return (
    <section className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
      <h2 className="text-xl font-semibold text-cyan-400 mb-5">🖥️ Capacidad del Servidor</h2>
      
      {planDonWeb && (
        <div className="mb-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
          <p className="text-xs text-purple-300">Plan DonWeb activo: <span className="font-medium text-white">{planDonWeb.vcpu} vCPU • {planDonWeb.ram}GB RAM • {planDonWeb.storage}GB SSD</span></p>
        </div>
      )}
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 text-sm mb-1">
              <Tooltip content="Cantidad de núcleos de procesamiento virtual del servidor.">
                <span>vCPU</span>
              </Tooltip>
            </label>
            <input
              type="number"
              value={capacidad.vcpu}
              onChange={(e) => handleChange('vcpu', e.target.value)}
              min="1"
              max="16"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1">
              <Tooltip content="Memoria RAM total del servidor en GB. Principal limitante para la cantidad de usuarios concurrentes.">
                <span>RAM Total (GB)</span>
              </Tooltip>
            </label>
            <input
              type="number"
              value={capacidad.ramTotal}
              onChange={(e) => handleChange('ramTotal', e.target.value)}
              step="1"
              min="1"
              max="64"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 text-sm mb-1">
              <Tooltip content="Espacio de almacenamiento total en disco SSD en GB.">
                <span>Storage Total (GB)</span>
              </Tooltip>
            </label>
            <input
              type="number"
              value={capacidad.storageTotal}
              onChange={(e) => handleChange('storageTotal', e.target.value)}
              min="10"
              max="480"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1">
              <Tooltip content="Límite de transferencia de datos mensual en Terabytes (TB).">
                <span>Transfer (TB/mes)</span>
              </Tooltip>
            </label>
            <input
              type="number"
              value={capacidad.transferTotal}
              onChange={(e) => handleChange('transferTotal', e.target.value)}
              min="1"
              max="10"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 text-sm mb-1">
              <Tooltip content="Cantidad promedio de RAM que consume cada cliente activo.">
                <span>RAM por cliente (GB)</span>
              </Tooltip>
            </label>
            <input
              type="number"
              value={capacidad.ramPorCliente}
              onChange={(e) => handleChange('ramPorCliente', e.target.value)}
              step="0.01"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1">
              <Tooltip content="Espacio en disco promedio que ocupa cada cliente (base de datos + archivos).">
                <span>Storage por cliente (GB)</span>
              </Tooltip>
            </label>
            <input
              type="number"
              value={capacidad.storagePorCliente}
              onChange={(e) => handleChange('storagePorCliente', e.target.value)}
              step="0.1"
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">
            <Tooltip content="Porcentaje de recursos que se reserva para picos de tráfico y evitar saturación (ej. 70% significa usar solo hasta el 70% de la capacidad).">
              <span>Margen de seguridad (%)</span>
            </Tooltip>
          </label>
          <input
            type="number"
            value={capacidad.margenSeguridad}
            onChange={(e) => handleChange('margenSeguridad', e.target.value)}
            min="0"
            max="100"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex justify-between py-2 border-b border-white/10">
          <Tooltip content="Máxima cantidad de clientes soportados solo considerando la RAM.">
            <span className="text-slate-400 cursor-help border-b border-dashed border-slate-600">Max por RAM:</span>
          </Tooltip>
          <span className="text-white font-medium">{maxRam}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-white/10">
          <Tooltip content="Máxima cantidad de clientes soportados solo considerando el Storage.">
            <span className="text-slate-400 cursor-help border-b border-dashed border-slate-600">Max por Storage:</span>
          </Tooltip>
          <span className="text-white font-medium">{maxStorage}</span>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-xl flex justify-between items-center">
          <Tooltip content="Capacidad máxima real de clientes considerando el recurso más limitante (RAM, Storage o Ancho de Banda) y aplicando el margen de seguridad.">
            <span className="font-medium cursor-help border-b border-dashed border-slate-600">Capacidad Real:</span>
          </Tooltip>
          <span className="text-2xl font-bold text-emerald-400">{capacidadReal}</span>
        </div>
      </div>
    </section>
  );
};

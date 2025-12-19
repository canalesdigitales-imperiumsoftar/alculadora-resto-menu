import type { TraficoState } from './CostCalculator';
import { formatPercent, getPercentColor } from './utils';
import { Tooltip } from './Tooltip';

interface Props {
  trafico: TraficoState;
  setTrafico: React.Dispatch<React.SetStateAction<TraficoState>>;
  gbPorClienteMes: number;
  maxBandwidth: number;
  requestsPorClienteMes: number;
  porcentajeBandwidth: number;
  clientesActuales: number;
}

export const TraficoCard = ({ 
  trafico, 
  setTrafico, 
  gbPorClienteMes, 
  maxBandwidth, 
  requestsPorClienteMes,
  porcentajeBandwidth 
}: Props) => {
  const handleChange = (field: keyof TraficoState, value: string) => {
    setTrafico(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  return (
    <section className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
      <h2 className="text-xl font-semibold text-cyan-400 mb-5">🌐 Tráfico y Transferencia</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-slate-400 text-sm mb-1">Bandwidth mensual incluido (GB)</label>
          <div className="relative">
            <input
              type="number"
              value={trafico.bandwidthTotal}
              readOnly
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-slate-400 cursor-not-allowed focus:outline-none"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
              Vinculado a Transfer (TB)
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Se calcula automáticamente según los TB de transferencia del servidor (1 TB = 1024 GB).
          </p>
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">Costo GB extra ($)</label>
          <input
            type="number"
            value={trafico.costoBandwidthExtra}
            onChange={(e) => handleChange('costoBandwidthExtra', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">Visitas promedio por cliente/día</label>
          <input
            type="number"
            value={trafico.visitasPorClienteDia}
            onChange={(e) => handleChange('visitasPorClienteDia', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">MB por visita (página + imágenes)</label>
          <input
            type="number"
            value={trafico.mbPorVisita}
            onChange={(e) => handleChange('mbPorVisita', e.target.value)}
            step="0.1"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-slate-400 text-sm mb-1">Requests por visita</label>
          <input
            type="number"
            value={trafico.requestsPorVisita}
            onChange={(e) => handleChange('requestsPorVisita', e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex justify-between py-2 border-b border-white/10">
          <Tooltip content="Consumo mensual de transferencia de datos proyectado para un solo cliente típico.">
            <span className="text-slate-400 cursor-help border-b border-dashed border-slate-600">GB/mes por cliente:</span>
          </Tooltip>
          <span className="text-white font-medium">{gbPorClienteMes.toFixed(1)}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-white/10">
          <Tooltip content="Cantidad máxima de clientes que soporta tu plan actual antes de consumir todo el ancho de banda mensual.">
            <span className="text-slate-400 cursor-help border-b border-dashed border-slate-600">Max clientes por Bandwidth:</span>
          </Tooltip>
          <span className="text-white font-medium">{maxBandwidth}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-white/10">
          <Tooltip content="Total de peticiones HTTP mensuales generadas por un cliente promedio. Importante para dimensionar CPU/RAM.">
            <span className="text-slate-400 cursor-help border-b border-dashed border-slate-600">Requests/mes por cliente:</span>
          </Tooltip>
          <span className="text-white font-medium">{requestsPorClienteMes.toLocaleString('es-AR')}</span>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-xl flex justify-between items-center">
          <Tooltip content="Porcentaje del ancho de banda total que están consumiendo tus clientes actuales.">
            <span className="font-medium cursor-help border-b border-dashed border-slate-600">% Bandwidth usado:</span>
          </Tooltip>
          <span className={`text-2xl font-bold ${getPercentColor(porcentajeBandwidth)}`}>
            {formatPercent(porcentajeBandwidth)}
          </span>
        </div>
      </div>
    </section>
  );
};

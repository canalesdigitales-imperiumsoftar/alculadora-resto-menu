import { formatCurrency, formatPercent, getPercentColor } from './utils';
import { Tooltip } from './Tooltip';

interface Props {
  clientesActuales: number;
  setClientesActuales: React.Dispatch<React.SetStateAction<number>>;
  costoUnitario: number;
  costoMarginal: number;
  porcentajeCapacidad: number;
  clientesDisponibles: number;
  margenPorcentaje: number;
  setMargenPorcentaje: React.Dispatch<React.SetStateAction<number>>;
}

export const SimuladorCard = ({ 
  clientesActuales, 
  setClientesActuales, 
  costoUnitario, 
  costoMarginal, 
  porcentajeCapacidad, 
  clientesDisponibles,
  margenPorcentaje,
  setMargenPorcentaje
}: Props) => {
  const precioPersonalizado = costoUnitario * (1 + margenPorcentaje / 100);
  const gananciaPorCliente = precioPersonalizado - costoUnitario;
  const gananciaTotal = gananciaPorCliente * clientesActuales;

  return (
    <section className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
      <h2 className="text-xl font-semibold text-cyan-400 mb-5">🧮 Simulador</h2>
      
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-slate-400 text-sm mb-2">Clientes Actuales</label>
          <input
            type="number"
            value={clientesActuales}
            onChange={(e) => setClientesActuales(parseInt(e.target.value) || 1)}
            min="1"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white text-xl text-center font-bold focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
          />
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-2">
            Margen Deseado ({margenPorcentaje}%)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              value={margenPorcentaje}
              onChange={(e) => setMargenPorcentaje(parseInt(e.target.value))}
              min="0"
              max="500"
              step="10"
              className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <input
              type="number"
              value={margenPorcentaje}
              onChange={(e) => setMargenPorcentaje(parseInt(e.target.value) || 0)}
              className="w-20 px-2 py-3 bg-white/5 border border-white/20 rounded-lg text-white text-xl text-center font-bold focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 p-4 rounded-xl text-center">
          <Tooltip content="Es el costo real por cliente hoy, dividiendo tus costos fijos totales por la cantidad de clientes actuales. Si tienes pocos clientes, este número será alto.">
            <span className="block text-slate-400 text-sm mb-1">Costo Unitario Total</span>
          </Tooltip>
          <span className="block text-xl font-bold text-cyan-400">{formatCurrency(costoUnitario)}</span>
        </div>
        <div className="bg-white/5 p-4 rounded-xl text-center">
          <Tooltip content="Es el costo de sumar UN cliente más si tu servidor estuviera lleno (tu piso técnico). Nunca deberías cobrar menos que esto.">
            <span className="block text-slate-400 text-sm mb-1">Costo Marginal</span>
          </Tooltip>
          <span className="block text-xl font-bold text-cyan-400">{formatCurrency(costoMarginal)}</span>
        </div>
        <div className="bg-white/5 p-4 rounded-xl text-center">
          <Tooltip content="Porcentaje de recursos del servidor (RAM, Storage, Transferencia) que están siendo utilizados actualmente.">
            <span className="block text-slate-400 text-sm mb-1">% Capacidad Usada</span>
          </Tooltip>
          <span className={`block text-xl font-bold ${getPercentColor(porcentajeCapacidad)}`}>
            {formatPercent(porcentajeCapacidad)}
          </span>
        </div>
        <div className="bg-white/5 p-4 rounded-xl text-center">
          <Tooltip content="Cantidad de clientes adicionales que puedes agregar con tu infraestructura actual antes de necesitar un upgrade.">
            <span className="block text-slate-400 text-sm mb-1">Clientes Disponibles</span>
          </Tooltip>
          <span className="block text-xl font-bold text-cyan-400">{clientesDisponibles}</span>
        </div>
      </div>

      <h3 className="text-slate-400 text-sm font-medium mb-3">Precio unitario segun margen de ganancia por cada cliente:</h3>
      <div className="w-full mb-6">
        <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500/20 text-xs text-emerald-300 rounded-bl-lg">
            Personalizado
          </div>
          <Tooltip content={`Costo Unitario + ${margenPorcentaje}% de margen. Tu precio objetivo según el simulador.`}>
            <span className="block text-sm text-emerald-300/80 mb-2 cursor-help">Precio Personalizado (+{margenPorcentaje}%)</span>
          </Tooltip>
          <span className="block text-3xl font-bold text-emerald-400">
            {formatCurrency(precioPersonalizado)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
          <Tooltip content="Ganancia neta que obtienes por cada cliente (Precio - Costo Unitario).">
            <span className="block text-slate-400 text-sm mb-1">Ganancia x Cliente</span>
          </Tooltip>
          <span className="block text-lg font-bold text-blue-400">{formatCurrency(gananciaPorCliente)}</span>
        </div>
        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
          <Tooltip content="Ganancia total estimada por mes con la cantidad actual de clientes.">
            <span className="block text-slate-400 text-sm mb-1">Ganancia Total Mensual</span>
          </Tooltip>
          <span className="block text-lg font-bold text-blue-400">{formatCurrency(gananciaTotal)}</span>
        </div>
      </div>
    </section>
  );
};

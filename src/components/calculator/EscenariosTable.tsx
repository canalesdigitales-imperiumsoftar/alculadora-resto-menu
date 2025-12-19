import { formatCurrency, formatPercent, getStatusInfo } from './utils';
import { Tooltip } from './Tooltip';

interface Props {
  totalCostoFijo: number;
  capacidadReal: number;
  margenPorcentaje: number;
  clientesActuales: number;
}

export const EscenariosTable = ({ totalCostoFijo, capacidadReal, margenPorcentaje, clientesActuales }: Props) => {
  // 1. Escenarios de crecimiento (desde la situación actual hacia arriba)
  const growthScenarios = [
    clientesActuales,
    Math.ceil(clientesActuales * 1.5),
    clientesActuales * 2,
    clientesActuales * 3,
    clientesActuales * 5,
    clientesActuales * 10
  ];

  // 2. Escenarios técnicos (para asegurar visualización de TODOS los estados)
  const stateScenarios = [
    Math.floor(capacidadReal * 0.45), // Muestra estado Óptimo
    Math.floor(capacidadReal * 0.75), // Muestra estado Atención
    Math.floor(capacidadReal * 0.95), // Muestra estado Crítico
    Math.floor(capacidadReal * 1.1)   // Muestra estado Escalar
  ];

  // Combinar, filtrar duplicados, eliminar valores inválidos y ordenar
  const escenarios = [...growthScenarios, ...stateScenarios]
    .filter((v, i, a) => a.indexOf(v) === i && v > 0)
    .sort((a, b) => a - b);

  return (
    <section className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
      <h2 className="text-xl font-semibold text-cyan-400 mb-5">📈 Tabla de Escenarios</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-cyan-500/10">
              <th className="px-4 py-3 text-center text-cyan-400 font-semibold">
                <Tooltip content="Cantidad de clientes simulados para este escenario.">
                  <span>Clientes</span>
                </Tooltip>
              </th>
              <th className="px-4 py-3 text-center text-cyan-400 font-semibold">
                <Tooltip content="Costo Fijo Total dividido por la cantidad de clientes de este escenario.">
                  <span>Costo Unitario</span>
                </Tooltip>
              </th>
              <th className="px-4 py-3 text-center text-cyan-400 font-semibold">
                <Tooltip content={`Costo Unitario + ${margenPorcentaje}% de margen. Precio sugerido calculado con tu margen personalizado.`}>
                  <span>Precio Personalizado</span>
                </Tooltip>
              </th>
              <th className="px-4 py-3 text-center text-cyan-400 font-semibold">
                <Tooltip content="Porcentaje de uso de los recursos del servidor (RAM, Storage, Transfer) en este escenario.">
                  <span>% Capacidad</span>
                </Tooltip>
              </th>
              <th className="px-4 py-3 text-center text-cyan-400 font-semibold">
                <Tooltip content="Estado de salud de la infraestructura. Si es Crítico o Escalar, necesitas un plan superior.">
                  <span>Estado</span>
                </Tooltip>
              </th>
            </tr>
          </thead>
          <tbody>
            {escenarios.map((clientes) => {
              const costoUnitario = totalCostoFijo / clientes;
              const precioRec = costoUnitario * (1 + margenPorcentaje / 100);
              const porcentaje = clientes / capacidadReal;
              const status = getStatusInfo(porcentaje);

              return (
                <tr key={clientes} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4 text-center text-white font-medium">{clientes}</td>
                  <td className="px-4 py-4 text-center text-white">{formatCurrency(costoUnitario)}</td>
                  <td className="px-4 py-4 text-center text-emerald-400 font-medium">{formatCurrency(precioRec)}</td>
                  <td className="px-4 py-4 text-center text-white">{formatPercent(porcentaje)}</td>
                  <td className="px-4 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${status.className}`}>
                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

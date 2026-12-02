export function ClientTickets() {
  const headerCellClass = "border-b border-gray-500 text-gray-400 text-left px-3 h-12";
  const bodyCellClass = "border-b border-gray-500 px-3 h-16 text-sm leading-[1.4]"

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl text-blue-dark font-bold leading-[1.4] mb-6">
        Meus chamados
      </h1>

      <div className="overflow-x-auto rounded-lg border border-gray-500">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th scope="col" className={headerCellClass}>Atualizado em</th>
              <th scope="col" className={headerCellClass}>ID</th>
              <th scope="col" className={headerCellClass}>Título</th>
              <th scope="col" className={headerCellClass}>Serviço</th>
              <th scope="col" className={headerCellClass}>Valor total</th>
              <th scope="col" className={headerCellClass}>Técnico</th>
              <th scope="col" className={headerCellClass}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={`${bodyCellClass} text-xs`}>01/12/2026</td>
              <td className={`${bodyCellClass} text-xs font-bold`}>0001</td>
              <td className={`${bodyCellClass} font-bold`}>Rede lenta</td>
              <td className={bodyCellClass}>Instalação de Rede</td>
              <td className={bodyCellClass}>R$ 180,00</td>
              <td className={bodyCellClass}>Carlos Silva</td>
              <td className={bodyCellClass}>
                <div className="flex items-center gap-2">

                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

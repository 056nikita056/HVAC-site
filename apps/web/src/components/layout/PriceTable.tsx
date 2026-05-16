interface PriceRow {
  service: string;
  price: string;
}

interface PriceTableProps {
  rows: PriceRow[];
  note?: string;
}

export function PriceTable({ rows, note }: PriceTableProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
      <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
        Стоимость монтажа
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-[var(--border-color)]">
              <th className="text-left py-3 px-4 text-[14px] font-semibold text-[var(--text-primary)]">
                Тип монтажа
              </th>
              <th className="text-right py-3 px-4 text-[14px] font-semibold text-[var(--text-primary)]">
                Цена
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className="border-b border-[var(--border-color)] last:border-b-0 hover:bg-[var(--bg-base)] transition-colors"
              >
                <td className="py-4 px-4 text-[16px] text-[var(--text-primary)]">
                  {row.service}
                </td>
                <td className="py-4 px-4 text-[16px] font-semibold text-[var(--text-primary)] text-right whitespace-nowrap">
                  {row.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note && (
        <div className="mt-6 p-4 bg-[var(--info-light)] rounded-lg border border-[var(--info)]">
          <p className="text-[14px] text-[var(--text-primary)]">
            <span className="font-semibold">Важно:</span> {note}
          </p>
        </div>
      )}
    </div>
  );
}

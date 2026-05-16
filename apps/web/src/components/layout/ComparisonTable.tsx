import { Check, X } from 'lucide-react';

interface ComparisonRow {
  feature: string;
  basic: string | boolean;
  optimal: string | boolean;
  premium: string | boolean;
}

interface ComparisonTableProps {
  rows: ComparisonRow[];
}

export function ComparisonTable({ rows }: ComparisonTableProps) {
  const renderCell = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-[var(--success)] mx-auto" />
      ) : (
        <X className="w-5 h-5 text-[var(--text-muted)] mx-auto" />
      );
    }
    return <span className="text-[14px] text-[var(--text-primary)]">{value}</span>;
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)] overflow-x-auto">
      <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
        Сравнение пакетов
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-[var(--border-color)]">
            <th className="text-left py-3 px-4 text-[14px] font-semibold text-[var(--text-primary)] min-w-[200px]">
              Функция
            </th>
            <th className="text-center py-3 px-4 text-[14px] font-semibold text-[var(--text-primary)] min-w-[120px]">
              Базовый
            </th>
            <th className="text-center py-3 px-4 text-[14px] font-semibold text-[var(--primary-brand)] min-w-[120px]">
              Оптимальный
            </th>
            <th className="text-center py-3 px-4 text-[14px] font-semibold text-[var(--text-primary)] min-w-[120px]">
              Премиум
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-b border-[var(--border-color)] last:border-b-0 hover:bg-[var(--bg-base)] transition-colors"
            >
              <td className="py-4 px-4 text-[14px] text-[var(--text-primary)]">
                {row.feature}
              </td>
              <td className="py-4 px-4 text-center">
                {renderCell(row.basic)}
              </td>
              <td className="py-4 px-4 text-center bg-[var(--primary-light)]">
                {renderCell(row.optimal)}
              </td>
              <td className="py-4 px-4 text-center">
                {renderCell(row.premium)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

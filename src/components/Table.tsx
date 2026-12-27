const Table = <T,>({
  columns,
  renderRow,
  data,
}: {
  columns: { header: string; accessor: string; className?: string }[];
  renderRow: (item: T) => React.ReactNode;
  data: T[];
}) => {
  return (
    <div className="mt-5 overflow-x-auto rounded-md border border-[#E7E5E4] bg-white">
      <table className="w-full min-w-160 border-collapse">
        <thead className="bg-[#FAFAF9]">
          <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.04em] text-[#78716C]">
            {columns.map((col) => (
              <th
                key={col.accessor}
                className={`px-4 py-3 ${col.className ?? ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_td]:border-t [&_td]:border-[#F0EEEB] [&_td]:px-4 [&_td]:py-3.5 [&_tr:hover]:bg-[#FAFAF9]">
          {data.length ? (
            data.map((item) => renderRow(item))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="py-12 text-center text-sm text-[#78716C]"
              >
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
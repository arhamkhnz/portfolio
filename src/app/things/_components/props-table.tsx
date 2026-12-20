export function PropsTable({ rows }: { rows: string[][] }) {
  return (
    <table className="w-full text-left text-[13px] leading-5">
      <thead className="text-neutral-500">
        <tr>
          <th className="pb-2 font-normal">Prop</th>
          <th className="px-2 pb-2 font-normal">Type</th>
          <th className="pb-2 text-right font-normal">Default</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([prop, type, value]) => (
          <tr key={prop} className="border-t border-neutral-200">
            <th scope="row" className="py-2 font-mono font-normal">
              {prop}
            </th>
            <td className="px-2 py-2 font-mono text-neutral-600">{type}</td>
            <td className="py-2 text-right text-neutral-600">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

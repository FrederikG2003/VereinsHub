export interface ColumnDef<T> {
    header: string;
    accessorKey?: keyof T;
    cell?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
    columns: ColumnDef<T>[];
    data: T[];
    emptyMessage?: string;
    onRowClick?: (row: T) => void;
}

export function DataTable<T>({ columns, data, emptyMessage = "Keine Daten vorhanden", onRowClick }: DataTableProps<T>) {
    if (data.length === 0) {
        return (
            <div className="w-full border border-border rounded-md p-8 text-center text-muted-foreground bg-muted/20">
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="w-full overflow-auto rounded-md border border-border">
            <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 border-b border-border">
                    <tr>
                        {columns.map((col, i) => (
                            <th key={i} className="px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {data.map((row, i) => (
                        <tr
                            key={i}
                            className={`bg-card hover:bg-muted/30 transition-colors ${onRowClick ? "cursor-pointer" : ""}`}
                            onClick={() => onRowClick && onRowClick(row)}
                        >
                            {columns.map((col, j) => (
                                <td key={j} className="px-4 py-3 align-middle">
                                    {col.cell ? col.cell(row) : (col.accessorKey ? String(row[col.accessorKey]) : "")}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

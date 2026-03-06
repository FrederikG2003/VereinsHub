import { useState, useEffect } from "react";
import { usersService, User } from "../services/usersService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { DataTable, ColumnDef } from "../components/ui/DataTable";
import { RoleBadge } from "../components/ui/RoleBadge";
import { Mail } from "lucide-react";

export function CoachesPage() {
    const [coaches, setCoaches] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchCoaches = () => {
        setLoading(true);
        usersService.getAll()
            .then(data => {
                setCoaches(data.filter(u => u.role === 'trainer' || u.role === 'admin'));
                setError(null);
            })
            .catch(err => {
                console.error(err);
                setError("Fehler beim Laden der Trainer.");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchCoaches();
    }, []);

    const columns: ColumnDef<User>[] = [
        { header: "Name", accessorKey: "name" },
        { header: "Abteilung", cell: (row) => row.sport || "Allgemein" },
        { header: "Rolle", cell: (row) => <RoleBadge role={row.role} /> },
        {
            header: "Kontakt",
            cell: (row) => (
                <a href={`mailto:${row.email}`} className="text-primary hover:underline inline-flex items-center gap-2">
                    <Mail className="w-4 h-4" /> {row.email}
                </a>
            )
        },
    ];

    if (loading) return <LoadingSpinner message="Lade Trainer..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchCoaches} />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Trainer & Übungsleiter</h2>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <DataTable
                    columns={columns}
                    data={coaches}
                    emptyMessage="Keine Trainer gefunden."
                />
            </div>
        </div>
    );
}

import { useState, useEffect } from "react";
import { eventsService, TournamentResult } from "../services/eventsService";
import { ShieldAlert, Trophy } from "lucide-react";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { DataTable, ColumnDef } from "../components/ui/DataTable";

export function EventsPage() {
    const [events, setEvents] = useState<TournamentResult[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEvents = () => {
        setLoading(true);
        eventsService.getAll()
            .then(data => {
                setEvents(data);
                setError(null);
            })
            .catch(err => {
                console.error(err);
                setError("Fehler beim Laden der Events.");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const columns: ColumnDef<TournamentResult>[] = [
        { header: "Event", accessorKey: "eventName" },
        { header: "Datum", cell: (row) => new Date(row.date).toLocaleDateString() },
        {
            header: "Mitglied",
            cell: (row) => row.member?.name || (
                <span className="text-muted-foreground italic">Gelöscht</span>
            )
        },
        {
            header: "Ergebnis",
            cell: (row) => (
                <span className={`inline-flex items-center gap-1.5 font-medium ${row.result === 'First' ? 'text-yellow-600' : row.result === 'Second' ? 'text-gray-400' : row.result === 'Third' ? 'text-amber-700' : 'text-blue-600'}`}>
                    <Trophy className="w-3.5 h-3.5" />
                    {row.result}
                </span>
            )
        },
        { header: "Notizen", accessorKey: "notes" },
    ];

    if (loading) return <LoadingSpinner message="Lade Events..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchEvents} />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Veranstaltungsergebnisse</h2>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <DataTable
                    columns={columns}
                    data={events}
                    emptyMessage="Bisher sind keine Ergebnisse dokumentiert."
                />
            </div>
        </div>
    );
}

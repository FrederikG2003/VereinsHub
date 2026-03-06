import { useState, useEffect } from "react";
import { usersService, User } from "../services/usersService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { DataTable, ColumnDef } from "../components/ui/DataTable";
import { RoleBadge } from "../components/ui/RoleBadge";
import { StatusBadge } from "../components/ui/StatusBadge";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

export function MembersPage() {
    const [members, setMembers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const role = localStorage.getItem('x-role') || 'mitglied';

    const fetchMembers = () => {
        setLoading(true);
        usersService.getAll()
            .then(data => {
                setMembers(data.filter(u => u.role !== 'admin'));
                setError(null);
            })
            .catch(err => {
                console.error(err);
                setError("Fehler beim Laden der Mitglieder.");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const columns: ColumnDef<User>[] = [
        { header: "Name", accessorKey: "name" },
        { header: "Email", accessorKey: "email" },
        { header: "Sportart", cell: (row) => row.sport || "-" },
        { header: "Rolle", cell: (row) => <RoleBadge role={row.role} /> },
        { header: "Status", cell: (row) => <StatusBadge status={row.membershipStatus} /> },
    ];

    if (loading) return <LoadingSpinner message="Lade Mitglieder..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchMembers} />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Mitgliederübersicht</h2>
                {role === 'admin' && (
                    <Link
                        to="/mitglieder/neu"
                        className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors text-sm font-medium"
                    >
                        <Plus className="w-4 h-4" /> Neues Mitglied
                    </Link>
                )}
            </div>

            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <DataTable
                    columns={columns}
                    data={members}
                    onRowClick={(row) => navigate(`/mitglieder/${row.id}`)}
                    emptyMessage="Keine Mitglieder gefunden."
                />
            </div>
        </div>
    );
}

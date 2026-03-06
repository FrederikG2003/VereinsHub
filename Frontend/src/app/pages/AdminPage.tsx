import { useState, useEffect } from "react";
import { usersService, User } from "../services/usersService";
import { trainingSessionsService, TrainingSession } from "../services/trainingSessionsService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { DataTable, ColumnDef } from "../components/ui/DataTable";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Server, Settings, Play, CheckCircle2, ChevronRight, Users, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

export function AdminPage() {
    const [recentMembers, setRecentMembers] = useState<User[]>([]);
    const [pendingSessions, setPendingSessions] = useState<TrainingSession[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [usersData, sessionsData] = await Promise.all([
                usersService.getAll(),
                trainingSessionsService.getAll()
            ]);
            setRecentMembers(usersData.reverse().slice(0, 5));
            setPendingSessions(sessionsData.filter((s: TrainingSession) => s.status === 'pending'));
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Fehler beim Laden der Admin-Daten.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);



    const handleApproveSession = async (id: number) => {
        try {
            await trainingSessionsService.approve(id);
            toast.success("Training genehmigt");
            fetchData();
        } catch (err) {
            toast.error("Fehler beim Genehmigen");
        }
    };



    if (loading) return <LoadingSpinner message="Lade Admin Dashboard..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchData} />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Neueste Mitglieder / Quick Actions */}
                <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                        <div className="bg-primary/10 p-2 rounded-lg">
                            <Users className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold">Mitglieder-Übersicht</h3>
                    </div>

                    <div className="flex gap-4 mb-6">
                        <Link
                            to="/mitglieder/neu"
                            className="flex-1 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-3 rounded-md transition-colors text-sm font-medium border border-primary/20 flex items-center justify-center gap-2"
                        >
                            <UserPlus className="w-4 h-4" /> Neues Mitglied anlegen
                        </Link>
                    </div>

                    <div className="mt-4">
                        <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Neueste Registrierungen</h4>
                        {recentMembers.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Keine Mitglieder gefunden.</p>
                        ) : (
                            <ul className="space-y-3">
                                {recentMembers.map(member => (
                                    <li key={member.id} className="flex justify-between items-center p-3 border border-border rounded-lg bg-background">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">{member.name}</p>
                                                <p className="text-xs text-muted-foreground">{member.email}</p>
                                            </div>
                                        </div>
                                        <Link to={`/mitglieder/${member.id}`} className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                                            Details <ChevronRight className="w-3 h-3" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>

                {/* Pending Approvals Section */}
                <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                        <div className="bg-orange-500/10 p-2 rounded-lg">
                            <Settings className="w-5 h-5 text-orange-500" />
                        </div>
                        <h3 className="text-xl font-bold">Offene Freigaben</h3>
                    </div>

                    {pendingSessions.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground bg-muted/20 rounded-lg border border-border/30">
                            <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-3 opacity-50" />
                            Alles erledigt! Keine offenen Freigaben.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {pendingSessions.map(session => (
                                <div key={session.id} className="flex justify-between items-center p-4 border border-border rounded-lg bg-background">
                                    <div>
                                        <h4 className="font-bold text-sm">{session.title}</h4>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {new Date(session.date).toLocaleDateString()} • Trainer: {session.coach?.name || 'Unbekannt'}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleApproveSession(session.id)}
                                        className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground px-3 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1"
                                    >
                                        Genehmigen <ChevronRight className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

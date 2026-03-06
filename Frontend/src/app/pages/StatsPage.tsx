import { useState, useEffect } from "react";
import { trainingSessionsService, TrainingSession } from "../services/trainingSessionsService";
import { eventsService, TournamentResult } from "../services/eventsService";
import { usersService } from "../services/usersService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { StatsCard } from "../components/StatsCard";
import { Calendar, Trophy, Users, TrendingUp } from "lucide-react";

export function StatsPage() {
    const [stats, setStats] = useState({
        totalSessions: 0,
        totalEvents: 0,
        totalMembers: 0,
        upcomingSessions: 0
    });
    const [recentEvents, setRecentEvents] = useState<TournamentResult[]>([]);
    const [upcomingSessionsList, setUpcomingSessionsList] = useState<TrainingSession[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = async () => {
        setLoading(true);
        try {
            const [sessions, events, users] = await Promise.all([
                trainingSessionsService.getAll(),
                eventsService.getAll(),
                usersService.getAll()
            ]);

            const upcoming = sessions.filter(s => new Date(s.date) >= new Date()).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

            setStats({
                totalSessions: sessions.length,
                totalEvents: events.length,
                totalMembers: users.filter(u => u.role === 'mitglied').length,
                upcomingSessions: upcoming.length
            });

            setUpcomingSessionsList(upcoming.slice(0, 5));
            setRecentEvents(events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5));
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Fehler beim Laden der Statistiken.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (loading) return <LoadingSpinner message="Lade Statistiken..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchStats} />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Vereinsstatistik</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                <StatsCard
                    title="Gesamte Sessions"
                    value={stats.totalSessions}
                    icon={Calendar}
                    description="Alle Trainings"
                />
                <StatsCard
                    title="Mitglieder"
                    value={stats.totalMembers}
                    icon={Users}
                    description="Aktive Mitglieder"
                />
                <StatsCard
                    title="In Planung"
                    value={stats.upcomingSessions}
                    icon={TrendingUp}
                    description="Zukünftige Sessions"
                />
                <StatsCard
                    title="Event Ergebnisse"
                    value={stats.totalEvents}
                    icon={Trophy}
                    description="Vom Verein dokumentiert"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Nächste Trainingseinheiten
                    </h3>
                    <div className="space-y-4">
                        {upcomingSessionsList.length === 0 ? (
                            <p className="text-muted-foreground text-sm">Keine anstehenden Trainings gefunden.</p>
                        ) : (
                            upcomingSessionsList.map((session: TrainingSession) => (
                                <div key={session.id} className="flex justify-between items-center p-4 rounded-lg bg-muted/50 border border-border/50">
                                    <div>
                                        <p className="font-semibold text-sm">{session.title}</p>
                                        <p className="text-xs text-muted-foreground">{new Date(session.date).toLocaleDateString()} - {session.durationMinutes} Min</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                            {session.type}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-primary" />
                        Aktuelle Event-Ergebnisse
                    </h3>
                    <div className="space-y-4">
                        {recentEvents.length === 0 ? (
                            <p className="text-muted-foreground text-sm">Keine Events dokumentiert.</p>
                        ) : (
                            recentEvents.map((event: TournamentResult) => (
                                <div key={event.id} className="flex flex-col p-4 rounded-lg bg-muted/50 border border-border/50">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="font-semibold text-sm">{event.eventName}</p>
                                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-primary text-primary-foreground">
                                            {event.result}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground">{new Date(event.date).toLocaleDateString()} • {event.notes || 'Keine Notizen'}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

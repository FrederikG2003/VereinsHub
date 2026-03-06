import { useState, useEffect } from "react";
import { FilterSection } from "../components/FilterSection";
import { TrainingSessionCard } from "../components/TrainingSessionCard";
import { trainingSessionsService, TrainingSession } from "../services/trainingSessionsService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { toast } from "sonner";

export function SessionsPage() {
    const [sessions, setSessions] = useState<TrainingSession[]>([]);
    const [filteredSessions, setFilteredSessions] = useState<TrainingSession[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [levelFilter, setLevelFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const role = localStorage.getItem('x-role') || 'mitglied';
    const userId = localStorage.getItem('x-user-id');

    const fetchSessions = () => {
        trainingSessionsService.getAll().then(data => {
            setSessions(data);
            applyFilters(data, searchTerm, typeFilter);
        }).catch(console.error);
    };

    useEffect(() => {
        fetchSessions();
    }, []);

    const applyFilters = (data: TrainingSession[], search: string, type: string) => {
        let filtered = data;
        if (search) {
            filtered = filtered.filter(s =>
                s.title.toLowerCase().includes(search.toLowerCase()) ||
                s.description.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (type !== 'all') {
            filtered = filtered.filter(s => s.type === type);
        }
        setFilteredSessions(filtered);
    };

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        applyFilters(sessions, value, typeFilter);
    };
    const handleTypeChange = (value: string) => {
        setTypeFilter(value);
        applyFilters(sessions, searchTerm, value);
    };

    const handleToggleSession = async (session: TrainingSession) => {
        const isJoined = session.participantIds?.includes(userId || '') || session.waitlistIds?.includes(userId || '');
        try {
            if (isJoined) {
                await trainingSessionsService.unregister(session.id);
                toast.success("Erfolgreich abgemeldet!");
            } else {
                await trainingSessionsService.register(session.id);
                toast.success("Erfolgreich angemeldet!");
            }
            fetchSessions();
        } catch (err: any) {
            toast.error(err.response?.data?.message || `Fehler beim ${isJoined ? 'Abmelden' : 'Anmelden'}`);
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-bold tracking-tight mb-8">Training Sessions</h2>

            <FilterSection
                onSearchChange={handleSearchChange}
                onTypeChange={handleTypeChange}
            />

            <Tabs defaultValue="all" className="mt-8">
                <TabsList className="mb-6 bg-muted/50 p-1">
                    <TabsTrigger value="all">Alle Sessions</TabsTrigger>
                    <TabsTrigger value="upcoming">Bevorstehend</TabsTrigger>
                </TabsList>

                <TabsContent value="all">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSessions.map(session => (
                            <TrainingSessionCard
                                key={session.id}
                                session={{
                                    id: session.id.toString(),
                                    title: session.title,
                                    instructor: session.coach?.name || 'Kein Trainer zugewiesen',
                                    instructorId: session.coach?.id?.toString() || '0',
                                    date: new Date(session.date).toLocaleDateString(),
                                    startTime: new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                    endTime: '',
                                    location: 'Sporthalle',
                                    level: 'Generell',
                                    maxParticipants: session.maxParticipants,
                                    currentParticipants: session.participantIds?.length || 0,
                                    description: session.description,
                                    type: session.type,
                                    status: session.status,
                                    isJoined: session.participantIds?.includes(userId || '') || session.waitlistIds?.includes(userId || '')
                                }}
                                onJoin={role === 'mitglied' ? () => handleToggleSession(session) : undefined}
                            />
                        ))}
                    </div>
                    {filteredSessions.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-lg border border-border/50">
                            Keine Sessions gefunden. Versuche andere Filter.
                        </div>
                    )}
                </TabsContent>
                <TabsContent value="upcoming">
                    <div className="text-center py-12 text-muted-foreground">Dieses Feature befindet sich noch in der Entwicklung.</div>
                </TabsContent>
            </Tabs>
        </div>
    );
}

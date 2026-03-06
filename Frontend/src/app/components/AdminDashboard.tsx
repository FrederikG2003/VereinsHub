import { Check, X } from "lucide-react";
import { TrainingSession } from "./TrainingSessionCard";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface AdminDashboardProps {
    sessions: TrainingSession[];
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
}

export function AdminDashboard({ sessions, onApprove, onReject }: AdminDashboardProps) {
    const pendingSessions = sessions.filter(s => s.status === 'pending');

    if (pendingSessions.length === 0) {
        return null;
    }

    return (
        <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Ausstehende Anfragen</h2>
            <div className="grid grid-cols-1 gap-4">
                {pendingSessions.map(session => (
                    <Card key={session.id} className="border-l-4 border-l-yellow-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xl font-bold">{session.title}</CardTitle>
                            <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-200">
                                Wartet auf Genehmigung
                            </Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="text-sm text-muted-foreground">
                                    <p><strong>Trainer:</strong> {session.instructor}</p>
                                    <p><strong>Datum:</strong> {session.date} | {session.startTime} - {session.endTime}</p>
                                    <p><strong>Ort:</strong> {session.location}</p>
                                </div>
                                <div className="flex gap-2 w-full md:w-auto">
                                    <button
                                        onClick={() => onApprove(session.id)}
                                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
                                    >
                                        <Check className="w-4 h-4" /> Genehmigen
                                    </button>
                                    <button
                                        onClick={() => onReject(session.id)}
                                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
                                    >
                                        <X className="w-4 h-4" /> Ablehnen
                                    </button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}

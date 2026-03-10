import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Users, Calendar, Trophy, TrendingUp, GraduationCap, PartyPopper, Clock, MapPin } from "lucide-react";
import { StatsCard } from "../components/StatsCard";
import { toast } from "sonner";
import { trainingSessionsService, TrainingSession } from "../services/trainingSessionsService";
import { ClubLeaderboard } from "../components/ClubLeaderboard";

export function HomePage() {
    const [nextTournament, setNextTournament] = useState<TrainingSession | null>(null);
    const [stats, setStats] = useState({ sessions: 0, participants: 0, upcoming: 0 });
    const role = localStorage.getItem('x-role') || 'mitglied';

    useEffect(() => {
        trainingSessionsService.getAll().then(sessions => {
            setStats({
                sessions: sessions.length,
                participants: sessions.reduce((sum, s) => sum + (s.participantIds?.length || 0), 0),
                upcoming: sessions.filter(s => new Date(s.date) > new Date()).length
            });
        });

        trainingSessionsService.getNextEvent().then(event => {
            setNextTournament(event);
        }).catch(console.error);
    }, []);

    return (
        <>
            {/* Integrated Hero Section */}
            <div className="relative w-full min-h-[550px] flex items-center overflow-hidden rounded-2xl border border-border/50 bg-card/30 mb-16 group shadow-2xl shadow-black/20">
                <div className="absolute inset-0 w-full h-full">
                    <div className="absolute right-0 top-0 h-full w-[70%] z-0">
                        <img
                            src="/hero-image.jpg"
                            alt="Two Athletes Training"
                            className="w-full h-full object-cover object-right opacity-90 transition-transform duration-1000 group-hover:scale-105"
                            style={{ maskImage: 'linear-gradient(to right, transparent, black 20%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%)' }}
                            onError={(e) => {
                                e.currentTarget.src = "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2000&auto=format&fit=crop";
                            }}
                        />
                        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 pointer-events-none" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10 pointer-events-none" />
                </div>

                <div className="relative z-20 w-full md:w-1/2 px-8 py-12 flex flex-col gap-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase w-fit">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Live Training v2.0
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                        Meistere deine <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Disziplin</span>
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                        Dein Weg zur Meisterschaft beginnt hier. Verwalte dein Training, analysiere deinen Fortschritt und erreiche deine Ziele mit modernster Technologie.
                    </p>
                    <div className="flex flex-wrap gap-4 mt-2">
                        <Link to="/sessions" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 text-lg">
                            Training planen
                        </Link>
                        <Link to="/events" className="bg-white/5 hover:bg-white/10 text-foreground border border-white/10 px-8 py-4 rounded-lg font-medium transition-colors backdrop-blur-sm">
                            Eventkalender
                        </Link>
                    </div>
                </div>
            </div>

            {/* Statistiken */}
            <section id="stats" className="mb-16">
                <h2 className="text-2xl font-bold tracking-tight mb-6">Vereinsübersicht</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatsCard
                        title="Trainings Sessions"
                        value={stats.sessions}
                        icon={Calendar}
                        description="Geplante Sessions"
                    />
                    <StatsCard
                        title="Teilnehmer"
                        value={stats.participants}
                        icon={Users}
                        description="Insgesamt angemeldet"
                    />
                    <StatsCard
                        title="Bevorstehend"
                        value={stats.upcoming}
                        icon={TrendingUp}
                        description="Sessions in Zukunft"
                    />
                    <StatsCard
                        title="Aktivität"
                        value="Sehr Hoch"
                        icon={Trophy}
                        description="Letzte 30 Tage"
                    />
                </div>
            </section>

            {/* Next Tournament & Leaderboard Split View */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                <div className="lg:col-span-2">
                    {nextTournament && (
                        <section>
                            <h2 className="text-2xl font-bold tracking-tight mb-6">Nächstes Turnier</h2>
                            <div className="group border border-border bg-card hover:border-foreground/20 transition-all rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm hover:shadow-md">
                                <div className="flex items-center gap-6">
                                    <div className="bg-primary/5 p-4 rounded-full text-primary">
                                        <Trophy className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 tracking-tight">{nextTournament.title}</h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4" /> {new Date(nextTournament.date).toLocaleDateString()}
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <Users className="w-4 h-4" /> {nextTournament.participantIds?.length || 0} / {nextTournament.maxParticipants}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <Link
                                    className="w-full md:w-auto bg-primary text-primary-foreground text-center hover:bg-primary/90 px-5 py-2.5 rounded-md font-medium text-sm transition-colors shadow-sm"
                                    to="/events"
                                >
                                    Details ansehen
                                </Link>
                            </div>
                        </section>
                    )}

                    <section className="mt-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold tracking-tight">Anstehende Events</h2>
                            <Link to="/events" className="text-sm font-medium text-primary hover:underline">Alle anzeigen</Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all rounded-xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md cursor-pointer">
                                <div className="flex items-start justify-between">
                                    <div className="bg-blue-500/10 p-3 rounded-lg text-blue-500">
                                        <GraduationCap className="w-6 h-6" />
                                    </div>
                                    <span className="text-xs font-medium bg-secondary px-2 py-1 rounded text-muted-foreground">15.04.2026</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Vereinsmeisterschaft</h3>
                                    <p className="text-sm text-muted-foreground">Melde dich rechtzeitig an und bereite dich vor.</p>
                                </div>
                            </div>

                            <div className="group border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all rounded-xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md cursor-pointer">
                                <div className="flex items-start justify-between">
                                    <div className="bg-purple-500/10 p-3 rounded-lg text-purple-500">
                                        <PartyPopper className="w-6 h-6" />
                                    </div>
                                    <span className="text-xs font-medium bg-secondary px-2 py-1 rounded text-muted-foreground">10.07.2026</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Sommerfest 2026</h3>
                                    <p className="text-sm text-muted-foreground">Gemeinsames Grillen und Vorführungen.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Leaderboard Section */}
                <div className="lg:col-span-1">
                    <ClubLeaderboard />
                </div>
            </div>

            {/* Spezielle Vereins-Infos auf der Startseite */}
            <section className="mt-8 bg-muted/30 rounded-xl p-8 border border-border/50">
                <h3 className="text-xl font-bold mb-4 tracking-tight">Über den VereinsHub</h3>
                <p className="text-muted-foreground mb-8 max-w-2xl">
                    Der VereinsHub bietet professionelles Training im Herzen der Region.
                    Von Anfängern bis zu Trainingsprofis - wir begleiten dich auf deinem Weg zur Meisterschaft.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-border/50">
                    <div>
                        <h4 className="font-semibold mb-3 text-foreground">Trainingszeiten</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Mo-Fr: 16:00 - 21:00<br />
                            Sa: 10:00 - 18:00<br />
                            So: 10:00 - 14:00
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3 text-foreground">Kontakt</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Email: info@vereinshub.de<br />
                            Tel: +49 7321 123456<br />
                            Adresse: Schloßhaustraße 10, 89518 Heidenheim
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3 text-foreground">Kernwerte</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Gemeinschaft • Respekt<br />
                            Durchhaltevermögen<br />
                            Leidenschaft • Teamgeist
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

import { Trophy, Medal, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Badge } from "./ui/badge";

interface Club {
    rank: number;
    name: string;
    points: number;
    location: string;
    isMyClub: boolean;
}

const clubs: Club[] = [
    { rank: 1, name: "VereinsHub Demo", points: 2840, location: "Heidenheim", isMyClub: true },
    { rank: 2, name: "Sportschule Aalen", points: 2750, location: "Aalen", isMyClub: false },
    { rank: 3, name: "Kampfkunstzentrum Ulm", points: 2400, location: "Ulm", isMyClub: false },
    { rank: 4, name: "Kampfsport Göppingen", points: 2150, location: "Göppingen", isMyClub: false },
    { rank: 5, name: "SV Mergelstetten", points: 1980, location: "Mergelstetten", isMyClub: false },
];

export function ClubLeaderboard() {
    return (
        <Card className="h-full">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Trophy className="w-6 h-6 text-amber-500" />
                    <CardTitle>Regionales Ranking</CardTitle>
                </div>
                <CardDescription>Top Vereine in der Region Ostwürttemberg</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {clubs.map((club) => (
                        <div
                            key={club.name}
                            className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${club.isMyClub
                                ? "bg-primary/5 border-primary shadow-sm"
                                : "bg-card border-border hover:bg-muted/50"
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${club.rank === 1 ? 'bg-yellow-500/20 text-yellow-600' :
                                    club.rank === 2 ? 'bg-slate-300/20 text-slate-600' :
                                        club.rank === 3 ? 'bg-amber-700/20 text-amber-700' :
                                            'bg-muted text-muted-foreground'
                                    }`}>
                                    {club.rank}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className={`font-semibold ${club.isMyClub ? 'text-primary' : ''}`}>
                                            {club.name}
                                        </span>
                                        {club.isMyClub && <Badge variant="secondary" className="text-xs">Wir</Badge>}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <MapPin className="w-3 h-3" />
                                        {club.location}
                                    </div>
                                </div>
                            </div>
                            <div className="font-mono font-bold text-lg">
                                {club.points} <span className="text-xs font-normal text-muted-foreground">Pkt</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

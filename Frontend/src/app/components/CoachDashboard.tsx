import { Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";

interface CoachDashboardProps {
    onRequestSession: () => void;
}

export function CoachDashboard({ onRequestSession }: CoachDashboardProps) {
    return (
        <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Trainer Bereich</h2>
            <Card className="group border border-border bg-card transition-all hover:border-foreground/20 cursor-pointer" onClick={onRequestSession}>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold">Neues Training planen</CardTitle>
                        <Plus className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                    <CardDescription>
                        Beantrage ein neues Training oder Seminar.
                    </CardDescription>
                </CardHeader>
            </Card>
        </section>
    );
}

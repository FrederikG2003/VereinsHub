import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";
import { usersService } from "./services/usersService";

interface RegisterPageProps {
    onRegister: () => void;
    onSwitchToLogin: () => void;
}

export function RegisterPage({ onRegister, onSwitchToLogin }: RegisterPageProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [sport, setSport] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await usersService.register({
                name,
                email,
                password,
                sport,
                role: 'mitglied',
                membershipStatus: 'active'
            } as any);
            toast.success("Registrierung erfolgreich! Du kannst dich jetzt anmelden.");
            onRegister(); // switch to login
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Registrierung fehlgeschlagen. Bitte prüfe deine Daten.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <Card className="w-full max-w-[380px] shadow-none border-border">
                <CardHeader className="text-center space-y-2 pt-10">
                    <div className="mx-auto bg-primary text-primary-foreground w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                        <UserPlus className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-xl font-bold tracking-tight">Konto erstellen</CardTitle>
                    <CardDescription>
                        Registriere dich als neues Vereinsmitglied.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pb-10">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium leading-none">Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Dein Vor- und Nachname"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium leading-none">E-Mail</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="name@beispiel.de"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium leading-none">Passwort</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Geheimes Passwort"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="sport" className="text-sm font-medium leading-none">Sportart (Optional)</label>
                            <input
                                id="sport"
                                type="text"
                                placeholder="z.B. Fußball, Leichtathletik"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={sport}
                                onChange={(e) => setSport(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center justify-center shadow-sm mt-2"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            ) : "Registrieren"}
                        </button>

                        <div className="pt-2 text-center text-sm">
                            <span className="text-muted-foreground mr-1">Du bist schon Mitglied?</span>
                            <button
                                type="button"
                                onClick={onSwitchToLogin}
                                className="text-primary hover:underline font-medium"
                            >
                                Anmelden
                            </button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

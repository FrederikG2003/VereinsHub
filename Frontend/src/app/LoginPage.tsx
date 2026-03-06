import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Lock } from "lucide-react";
import { toast } from "sonner";

import { usersService } from "./services/usersService";

interface LoginPageProps {
    onLogin: () => void;
    onSwitchToRegister?: () => void;
}

export function LoginPage({ onLogin, onSwitchToRegister }: LoginPageProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const user = await usersService.login(email, password);
            localStorage.setItem('x-role', user.role);
            localStorage.setItem('x-user-id', user.id.toString());
            localStorage.setItem('x-user-name', user.name);
            localStorage.setItem('x-user-email', user.email);
            toast.success(`Willkommen zurück, ${user.name}!`);
            onLogin();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Login fehlgeschlagen. Bitte prüfe deine Daten.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <Card className="w-full max-w-[380px] shadow-none border-border">
                <CardHeader className="text-center space-y-2 pt-10">
                    <div className="mx-auto bg-primary text-primary-foreground w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                        <Lock className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-xl font-bold tracking-tight">Willkommen zurück</CardTitle>
                    <CardDescription>
                        Bitte melde dich mit deiner E-Mail-Adresse an.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pb-10">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium leading-none">
                                Email
                            </label>
                            <input
                                id="email"
                                type="text"
                                placeholder="name@beispiel.de"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium leading-none">
                                Passwort
                            </label>
                            <input
                                id="password"
                                type="password"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center justify-center shadow-sm"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            ) : "Anmelden"}
                        </button>

                        {onSwitchToRegister && (
                            <div className="pt-2 text-center text-sm">
                                <span className="text-muted-foreground mr-1">Noch kein Account?</span>
                                <button
                                    type="button"
                                    onClick={onSwitchToRegister}
                                    className="text-primary hover:underline font-medium"
                                >
                                    Jetzt registrieren
                                </button>
                            </div>
                        )}
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}

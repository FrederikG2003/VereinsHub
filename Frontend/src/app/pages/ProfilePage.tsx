import { useState, useEffect } from "react";
import { usersService, User } from "../services/usersService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { RoleBadge } from "../components/ui/RoleBadge";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Link } from "react-router-dom";
import { Edit2 } from "lucide-react";

export function ProfilePage() {
    const [profile, setProfile] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = () => {
        setLoading(true);
        const userId = Number(localStorage.getItem('x-user-id')) || 4;

        usersService.getById(userId)
            .then(data => {
                setProfile(data);
                setError(null);
            })
            .catch(err => {
                console.error(err);
                setError("Fehler beim Laden des Profils.");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    if (loading) return <LoadingSpinner message="Lade dein Profil..." />;
    if (error || !profile) return <ErrorMessage message={error || "Profil konnte nicht geladen werden"} onRetry={fetchProfile} />;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Mein Profil</h2>
                <Link
                    to="/profil/bearbeiten"
                    className="flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-md transition-colors text-sm font-medium border border-border"
                >
                    <Edit2 className="w-4 h-4" /> Profil bearbeiten
                </Link>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center text-primary text-5xl font-bold shrink-0">
                        {profile.name.charAt(0)}
                    </div>

                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
                            <RoleBadge role={profile.role} />
                            <StatusBadge status={profile.membershipStatus} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 text-sm pt-6 border-t border-border">
                            <div>
                                <p className="text-muted-foreground mb-1 font-medium">E-Mail Adresse</p>
                                <p className="text-foreground text-base">{profile.email}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground mb-1 font-medium">Sportart</p>
                                <p className="text-foreground text-base">{profile.sport || "Nicht angegeben"}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground mb-1 font-medium">Alter</p>
                                <p className="text-foreground text-base">{profile.age ? `${profile.age} Jahre` : "Nicht angegeben"}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground mb-1 font-medium">Mitglied seit</p>
                                <p className="text-foreground text-base">{profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "Nicht erfasst"}</p>
                            </div>
                            {profile.contactInfo && (
                                <div className="md:col-span-2">
                                    <p className="text-muted-foreground mb-1 font-medium">Kontaktinfo (Notfall)</p>
                                    <p className="text-foreground text-base">{profile.contactInfo}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

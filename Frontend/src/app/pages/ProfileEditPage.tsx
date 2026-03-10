import { useState, useEffect } from "react";
import { usersService, User } from "../services/usersService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

export function ProfileEditPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState<Partial<User>>({
        name: "",
        email: "",
        sport: "",
        age: undefined,
        contactInfo: ""
    });

    const userId = Number(localStorage.getItem('x-user-id')) || 4;

    const fetchProfile = () => {
        setLoading(true);
        usersService.getById(userId)
            .then(data => {
                setFormData({
                    name: data.name,
                    email: data.email,
                    sport: data.sport,
                    age: data.age,
                    contactInfo: data.contactInfo
                });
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'age' ? (value ? Number(value) : undefined) : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            await usersService.update(userId, formData);
            if (formData.name) localStorage.setItem('x-user-name', formData.name);
            if (formData.email) localStorage.setItem('x-user-email', formData.email);
            window.dispatchEvent(new Event('user-updated'));
            toast.success("Profil erfolgreich aktualisiert");
            navigate("/profil");
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Fehler beim Speichern des Profils");
            setSaving(false);
        }
    };

    if (loading) return <LoadingSpinner message="Lade Formulardaten..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchProfile} />;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <Link to="/profil" className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium">
                    <ArrowLeft className="w-4 h-4" /> Zurück zum Profil
                </Link>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold tracking-tight mb-6">Profil bearbeiten</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Name *</label>
                            <input
                                id="name"
                                name="name"
                                required
                                value={formData.name || ""}
                                onChange={handleChange}
                                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">E-Mail *</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email || ""}
                                onChange={handleChange}
                                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>

                        <div className="space-y-2 flex flex-col justify-end">
                            <span className="text-xs text-muted-foreground italic mt-2">
                                Hinweis: Rolle und Mitgliedsstatus können nur von einem Admin geändert werden.
                            </span>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="age" className="text-sm font-medium">Alter</label>
                            <input
                                id="age"
                                name="age"
                                type="number"
                                value={formData.age || ""}
                                onChange={handleChange}
                                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label htmlFor="sport" className="text-sm font-medium">Sportart / Abteilung</label>
                            <input
                                id="sport"
                                name="sport"
                                value={formData.sport || ""}
                                onChange={handleChange}
                                placeholder="z.B. Fußball, Leichtathletik"
                                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label htmlFor="contactInfo" className="text-sm font-medium">Kontaktinfo (Notfall)</label>
                            <input
                                id="contactInfo"
                                name="contactInfo"
                                value={formData.contactInfo || ""}
                                onChange={handleChange}
                                placeholder="Tel. Nummer der Eltern oder Partner"
                                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 rounded-md text-sm font-medium transition-colors"
                        >
                            <Save className="w-4 h-4" /> {saving ? 'Wird gespeichert...' : 'Änderungen speichern'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

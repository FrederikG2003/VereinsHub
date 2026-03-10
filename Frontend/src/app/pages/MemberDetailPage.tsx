import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usersService, User } from "../services/usersService";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { RoleBadge } from "../components/ui/RoleBadge";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

export function MemberDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [member, setMember] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);
    const navigate = useNavigate();

    const [adminRole, setAdminRole] = useState('');
    const [adminSport, setAdminSport] = useState('');

    const role = localStorage.getItem('x-role');
    const isAdmin = role === 'admin';

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        usersService.getById(Number(id))
            .then(data => {
                setMember(data);
                setAdminRole(data.role);
                setAdminSport(data.sport || '');
                setError(null);
            })
            .catch(err => {
                console.error(err);
                setError("Fehler beim Laden der Mitgliedsdaten.");
            })
            .finally(() => setLoading(false));
    }, [id]);

    const handleDelete = async () => {
        if (!id || !isAdmin) return;

        if (confirm("Möchtest du dieses Mitglied wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.")) {
            try {
                setDeleting(true);
                await usersService.delete(Number(id));
                toast.success("Mitglied erfolgreich gelöscht");
                navigate("/mitglieder");
            } catch (err) {
                toast.error("Fehler beim Löschen des Mitglieds");
                setDeleting(false);
            }
        }
    };

    const handleAdminUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!id || !isAdmin) return;

        try {
            await usersService.update(Number(id), { role: adminRole as any, sport: adminSport });
            toast.success("Mitgliedsdaten aktualisiert");

            const data = await usersService.getById(Number(id));
            setMember(data);
            setAdminRole(data.role);
            setAdminSport(data.sport || '');
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Fehler beim Aktualisieren");
        }
    };

    if (loading) return <LoadingSpinner message="Lade Details..." />;
    if (error || !member) return <ErrorMessage message={error || "Mitglied nicht gefunden"} />;

    return (
        <div>
            <div className="mb-6 flex justify-between items-center">
                <Link to="/mitglieder" className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-medium">
                    <ArrowLeft className="w-4 h-4" /> Zurück zur Übersicht
                </Link>
                {isAdmin && (
                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="inline-flex items-center gap-2 text-sm text-destructive border border-destructive/30 hover:bg-destructive/10 px-3 py-1.5 rounded-md transition-colors"
                    >
                        <Trash2 className="w-4 h-4" /> {deleting ? 'Wird gelöscht...' : 'Mitglied löschen'}
                    </button>
                )}
            </div>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-bold shrink-0">
                        {member.name.charAt(0)}
                    </div>

                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                            <h1 className="text-3xl font-bold tracking-tight">{member.name}</h1>
                            <RoleBadge role={member.role} />
                            <StatusBadge status={member.membershipStatus} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm mt-8">
                            <div>
                                <p className="text-muted-foreground mb-1">E-Mail Adresse</p>
                                <p className="font-medium text-foreground">{member.email}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground mb-1">Sportart</p>
                                <p className="font-medium text-foreground">{member.sport || "-"}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground mb-1">Mitglied seit</p>
                                <p className="font-medium text-foreground">{member.createdAt ? new Date(member.createdAt).toLocaleDateString() : "-"}</p>
                            </div>
                            {member.contactInfo && (
                                <div className="md:col-span-2">
                                    <p className="text-muted-foreground mb-1">Kontaktinfo</p>
                                    <p className="font-medium text-foreground">{member.contactInfo}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {isAdmin && (
                <div className="bg-card border border-border rounded-xl p-8 shadow-sm mt-8">
                    <h2 className="text-xl font-bold tracking-tight mb-6">Admin Aktionen</h2>
                    <form onSubmit={handleAdminUpdate} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Rolle ändern</label>
                                <select
                                    className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                    value={adminRole}
                                    onChange={e => setAdminRole(e.target.value)}
                                >
                                    <option value="mitglied">Mitglied</option>
                                    <option value="trainer">Trainer</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Sportart / Abteilung anpassen</label>
                                <input
                                    className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                    value={adminSport}
                                    placeholder="z.B. Fußball, Leichtathletik"
                                    onChange={e => setAdminSport(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end pt-2">
                            <button
                                type="submit"
                                className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Änderungen speichern
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

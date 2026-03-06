import { Link } from "react-router-dom";

export function Footer() {
    return (
        <footer className="w-full border-t border-border/40 bg-background py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-bold mb-4 text-foreground">VereinsHub</h4>
                    <p className="text-sm text-muted-foreground">
                        Die Verwaltungsplattform für Sportvereine.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold mb-4 text-foreground">Rechtliches</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                        <li>
                            <Link to="/impressum" className="hover:text-foreground transition-colors">Impressum</Link>
                        </li>
                        <li>
                            <Link to="/datenschutz" className="hover:text-foreground transition-colors">Datenschutz</Link>
                        </li>
                        <li>
                            <Link to="/agb" className="hover:text-foreground transition-colors">AGB</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4 text-foreground">Kontakt</h4>
                    <p className="text-sm text-muted-foreground">
                        info@vereinshub.de<br />
                        Tel: +49 7321 123456<br />
                        Schloßhaustraße 10, 89518 Heidenheim
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} VereinsHub Demo. Alle Rechte vorbehalten.
            </div>
        </footer>
    );
}


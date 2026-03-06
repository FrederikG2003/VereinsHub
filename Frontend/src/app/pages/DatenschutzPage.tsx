export function DatenschutzPage() {
    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Datenschutzerklärung</h2>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm space-y-6 text-sm text-muted-foreground leading-relaxed">
                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">1. Datenschutz auf einen Blick</h3>
                    <p>
                        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">2. Welche Daten wir erheben</h3>
                    <p>
                        Im Rahmen der Mitgliederverwaltung verarbeiten wir folgende Daten:
                    </p>
                    <ul className="list-disc ml-6 mt-2 space-y-1">
                        <li>Name und Vorname</li>
                        <li>E-Mail-Adresse</li>
                        <li>Alter</li>
                        <li>Sportart / Abteilung</li>
                        <li>Kontaktinformationen (optional)</li>
                        <li>Anwesenheitsdaten bei Trainingseinheiten</li>
                    </ul>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">3. Rechtsgrundlage der Verarbeitung</h3>
                    <p>
                        Die Verarbeitung der Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Verarbeitung zur Erfüllung eines Vertrags) im Rahmen der Vereinsmitgliedschaft sowie auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) für die vereinsinterne Kommunikation und Verwaltung.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">4. Speicherdauer</h3>
                    <p>
                        Ihre Daten werden gelöscht, sobald sie für den Zweck der Erhebung nicht mehr erforderlich sind. Bei einer Kündigung der Mitgliedschaft werden Ihre Daten nach Ablauf der gesetzlichen Aufbewahrungsfristen (in der Regel 10 Jahre für Buchungsunterlagen) gelöscht.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">5. Ihre Rechte</h3>
                    <p>
                        Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer gespeicherten personenbezogenen Daten, ein Widerspruchsrecht gegen die Verarbeitung sowie ein Recht auf Datenübertragbarkeit. Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt oder Ihre datenschutzrechtlichen Ansprüche in sonstiger Weise verletzt worden sind, können Sie sich bei der zuständigen Datenschutzbehörde beschweren.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">6. Kontakt Datenschutzbeauftragter</h3>
                    <p>
                        VereinsHub Demo e.V.<br />
                        z. Hd. Datenschutzbeauftragter<br />
                        Schloßhaustraße 10, 89518 Heidenheim<br />
                        E-Mail: datenschutz@vereinshub.de
                    </p>
                </section>
            </div>
        </div>
    );
}

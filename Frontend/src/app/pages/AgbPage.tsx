export function AgbPage() {
    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Allgemeine Geschäftsbedingungen (AGB)</h2>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm space-y-6 text-sm text-muted-foreground leading-relaxed">
                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 1 Geltungsbereich</h3>
                    <p>
                        Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Mitglieder der VereinsHub Demo. Mit der Anmeldung und Nutzung des Systems erklären Sie sich mit diesen Bedingungen einverstanden.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 2 Mitgliedschaft</h3>
                    <p>
                        Die Mitgliedschaft im Verein setzt eine schriftliche Beitrittserklärung voraus. Die Mitgliedschaft beginnt mit der Bestätigung durch den Vorstand. Der Mitgliedsbeitrag ist monatlich im Voraus zu entrichten. Der aktuelle Beitragssatz ist der aktuellen Beitragsordnung zu entnehmen.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 3 Nutzung der Plattform</h3>
                    <p>
                        Mitglieder erhalten Zugang zur Verwaltungsplattform VereinsHub. Die Plattform dient ausschließlich der vereinsinternen Kommunikation und Verwaltung. Eine Weitergabe der Zugangsdaten ist untersagt. Der Verein behält sich vor, den Zugang bei Missbrauch oder Kündigung der Mitgliedschaft zu sperren.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 4 Trainingsbuchung</h3>
                    <p>
                        Trainingseinheiten können über die Plattform gebucht werden. Eine Stornierung ist bis zu 24 Stunden vor Trainingsbeginn kostenfrei möglich. Bei der Buchung von Turnierteilnahmen gelten gesonderte Stornierungsbedingungen, die im Einzelfall kommuniziert werden.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 5 Haftung</h3>
                    <p>
                        Der Verein übernimmt keine Haftung für Schäden, die durch eine unsachgemäße Nutzung der Plattform oder durch die Weitergabe von Zugangsdaten entstehen. Die Teilnahme am Training und an Veranstaltungen erfolgt auf eigene Gefahr. Für mitgebrachte Gegenstände übernimmt der Verein keine Haftung.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 6 Kündigung</h3>
                    <p>
                        Die Mitgliedschaft kann zum Ende eines Quartals mit einer Frist von einem Monat schriftlich (per E-Mail oder Brief) gekündigt werden. Nach Eingang der Kündigung wird der Zugang zur Plattform zum Ende der Mitgliedschaft gesperrt.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">§ 7 Änderungen der AGB</h3>
                    <p>
                        Der Verein behält sich das Recht vor, diese AGB jederzeit zu ändern. Änderungen werden den Mitgliedern mindestens 4 Wochen vor Inkrafttreten per E-Mail mitgeteilt. Stand: März 2026.
                    </p>
                </section>
            </div>
        </div>
    );
}

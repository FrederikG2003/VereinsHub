export function ImpressumPage() {
    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Impressum</h2>

            <div className="bg-card border border-border rounded-xl p-8 shadow-sm space-y-6 text-sm text-muted-foreground leading-relaxed">
                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">Angaben gemäß § 5 TMG</h3>
                    <p>
                        VereinsHub Demo e.V.<br />
                        Schloßhaustraße 10<br />
                        89518 Heidenheim an der Brenz<br />
                        Deutschland
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">Vereinsregister</h3>
                    <p>
                        Registergericht: Amtsgericht Ulm<br />
                        Registernummer: VR 3412<br />
                        Steuernummer: 88 040 / 05123
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">Vertreten durch</h3>
                    <p>
                        1. Vorsitzender: Thomas Berger<br />
                        2. Vorsitzender: Monika Hess
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">Kontakt</h3>
                    <p>
                        Telefon: +49 7321 123456<br />
                        E-Mail: info@vereinshub.de<br />
                        Website: www.vereinshub.de
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">Haftungsausschluss</h3>
                    <p>
                        Die Inhalte dieser Website werden mit größtmöglicher Sorgfalt erstellt. Der Verein übernimmt jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
                    </p>
                </section>

                <section>
                    <h3 className="text-foreground font-semibold text-base mb-3">Urheberrecht</h3>
                    <p>
                        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                    </p>
                </section>
            </div>
        </div>
    );
}

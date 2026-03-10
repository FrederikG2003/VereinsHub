# VereinsHub

## Projektinfos
- Vorlesung: Web-Programmierung
- Studiengang: Wirtschaftsinformatik, DHBW Heidenheim
- Matrikelnummern: [Bitte hier eure Matrikelnummern eintragen]

## Was ist das?
Eine Verwaltungsplattform für Sportvereine. Frontend in React, Backend in NestJS mit SQLite.
Es gibt drei Rollen: `admin`, `trainer`, `mitglied`.

## Voraussetzungen
- Node.js >= 18
- npm >= 9

## Installation & Start

**1. Dependencies installieren:**
```bash
cd Frontend
npm install
cd ../backend
npm install
```

**2. Datenbank mit Testdaten befüllen:**
```bash
cd backend
npm run build
npm run seed
```
Danach liegt eine `db.sqlite` mit Demo-Usern und Trainings bereit.

**3. Backend starten (neues Terminal):**
```bash
cd backend
npm run start:dev
```
Läuft dann auf http://localhost:3000. Swagger-Doku: http://localhost:3000/api

**4. Frontend starten (neues Terminal):**
```bash
cd Frontend
npm run dev
```
Läuft dann auf http://localhost:5173.

## Test-Login
Nach dem Seeden kann man sich z.B. einloggen mit:
- **Admin:** `test@vereinshub.com` / `Passwort123`

Die Rolle wird nach dem Login automatisch aus der Datenbank geladen.

# VereinsHub – Mitgliederverwaltung

## Projektinformationen
- Event: Web-Programmierung (Vorlesung)
- Gruppe / Matrikelnummern: [Bitte hier eure Matrikelnummern eintragen]
- Thema: VereinsHub (Sportverein-Verwaltung)

## Architektur-Übersicht
Das Projekt besteht aus zwei Hauptteilen, die miteinander interagieren:
1. **Frontend (React)**: Ein React-Projekt (Vite, TypeScript, TailwindCSS). Es implementiert ein simples Rollensystem (`admin`, `trainer`, `mitglied`), welches zur Demonstrationszwecken im LocalStorage gespeichert und über einen Rollen-Header an das API übertragen wird.
2. **Backend (NestJS)**: Ein REST-API mit TypeORM für SQLite.

## Technische Voraussetzungen
Um das Projekt auszuführen, benötigen Sie:
- Node.js (Version >= 18)
- NPM (Version >= 9)

## Setup & Start (Lokale Umgebung)

Befolgen Sie diese Schritte genau, um die gesamten Anwendungen inklusive Demo-Daten zum Laufen zu bringen:

1. **Abhängigkeiten installieren:**
   Führen Sie sowohl im `Frontend` als auch im `backend` Verzeichnis aus:

   cd Frontend
   npm install
   cd ../backend
   npm install


2. **Datenbank mit Beispiel-Daten befüllen:**
   Wechseln Sie in den `backend` Ordner und erstellen Sie die initialen Daten:

   cd backend
   npm run seed

   *(Daraufhin wird die `db.sqlite` automatisch inklusive Admin, Trainer und Mitgliedern sowie Trainings angelegt.)*

3. **Backend-Server starten:**
   Im Ordner `backend`:

   npm run dev
 
   Das Backend ist nun unter `http://localhost:3000` sowie die Swagger-API-Doku unter `http://localhost:3000/api` erreichbar.

4. **Frontend starten:**
   Öffnen Sie ein neues Terminal im Ordner `Frontend`:

   npm run dev

# VereinsHub – Taekwondo Mitgliederverwaltung

## Projektinformationen
- Event: Web-Programmierung (Vorlesung)
- Gruppe / Matrikelnummern: [Bitte hier eure Matrikelnummern eintragen]
- Thema: VereinsHub für Taekwondo

## Architektur-Übersicht
Das Projekt besteht aus zwei Hauptteilen, die miteinander interagieren:
1. **Frontend (React)**: Ein React-Projekt (Vite, TypeScript, TailwindCSS). Es implementiert ein simples Rollensystem (`admin`, `trainer`, `mitglied`), welches zur Demonstrationszwecken im LocalStorage gespeichert und über einen Rollen-Header an das API übertragen wird.
2. **Backend (NestJS)**: Ein REST-API mit TypeORM für SQLite
   Die App ist nun z.B. unter `http://localhost:5173` erreichbar.

Sie können sich im Frontend nun über die Anmeldeseite z.B. mit `test@vereinshub.com` und dem Passwort `Passwort123` einloggen, um das System als Admin zu betrachten.

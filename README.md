# KEBAPO Döner | Brunnenthal (React + Vercel)

React/Vite-Webprojekt für das **KEBAPO Döner Brunnenthal** Website-Konzept inklusive Serverless-API (`/api/reviews`) für öffentliche Live-Bewertungen auf Vercel.

## Lokal starten

```bash
npm install
npm run dev
```

*(Ohne verbundene Vercel-Datenbank läuft der Bewertungsbereich lokal automatisch im Browser-Testmodus über `localStorage`.)*

## Auf Vercel via GitHub veröffentlichen (inkl. Live-Reviews)

1. **Auf GitHub pushen**
   Erstelle ein neues Repository auf GitHub (z. B. `kebapo`) und führe im Projektordner aus:
   ```bash
   git remote add origin https://github.com/<DEIN-USER>/<DEIN-REPO>.git
   git push -u origin main
   ```

2. **In Vercel importieren**
   - Öffne [vercel.com/new](https://vercel.com/new) und importiere dein GitHub-Repository.
   - Vercel erkennt **Vite** automatisch (`Build Command`: `npm run build`, `Output Directory`: `dist`).
   - Klicke auf **Deploy**.

3. **Vercel Storage für die Bewertungen verbinden (1 Klick, kostenlos)**
   - Öffne dein Projekt im **Vercel Dashboard** → Tab **Storage** → **Create Database** (Marketplace).
   - Wähle entweder:
     - **Upstash for Redis** *(empfohlen – kostenloser Free-Tier, keinerlei Tabellen-Setup nötig)* **oder**
     - **Neon Serverless Postgres** *(kostenloser Free-Tier – die Tabelle `kebapo_reviews` wird beim ersten Aufruf automatisch angelegt)*.
   - Verbinde die Datenbank mit deinem Projekt (**Connect Project**) und führe unter **Deployments** kurz einen **Redeploy** aus, damit die neuen Umgebungsvariablen aktiv sind.

Ab sofort läuft der Bewertungsbereich automatisch im **Online-Modus** und jede neue Bewertung ist sofort für alle Besucher sichtbar.

# Frontend

Dies ist das Frontend, basierend auf [Vite](https://vitejs.dev/) und React. 
Das Projekt verwendet verschiedene Visualisierungsbibliotheken wie `recharts`, `chart.js`, `d3` sowie `react-joyride` für geführte Touren.

---

## Was machen `package.json` und `package-lock.json`?

### `package.json`

Diese Datei listet:

- die Abhängigkeiten deines Projekts (`dependencies`)
- Entwicklungsabhängigkeiten (`devDependencies`)
- nützliche Skripte (z. B. `npm run dev`)
- Metadaten wie Name, Version etc.

Sie ist die Grundlage, damit man das Projekt installieren und starten kann.

### `package-lock.json`

Diese Datei wird automatisch von npm erstellt und speichert die exakten Versionen aller installierten Pakete.  
Sie sorgt dafür, dass jeder exakt dieselbe Umgebung bekommt – auch über Betriebssysteme hinweg.

---

## Projekt starten

### 1. Repository klonen

```bash
git clone <REPO-URL>
cd frontend```

---

### 2. Abhängigkeiten installieren

```bash
npm install```

Dieser Befehl liest die package.json und lädt alle dort gelisteten Paktete herunter. Die Pakete werden im Order node_modules/ abgelegt,
der lokal auf dem Rechner entsteht.
Das sorgt dafür das man alle Bibliotheken hat, die das Projekt benötigt.

Falls bereits ein node_modules/ -Ordner vorhanden ist kann er mit folgendem Befehl gelöscht werden:
```bash
rm -rf node_module```

---

### 3. Entwicklungsserver starten

```bash
npm run dev```

Dieser Befehl startet den Entwicklungsserver von Vite
Standardmäßig läuft der Server auf http://localhost:5173. Die genaue Adresse wird im Terminal angezeigt.


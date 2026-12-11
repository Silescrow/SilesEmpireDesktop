# ⚠️ WICHTIG – Regeln für dieses Repo (SilesEmpireDesktop)

- Immer **Deutsch** mit dem Nutzer (Erdal) reden.
- Dieses Repo baut nur die **PC-/Windows-Fassung** von Siles Empire. Der Spielcode liegt in `Silescrow/SilesEmpireGithub`, Backups in `Silescrow/Siles-Empire`. Projekte nie mischen.
- `models_hd/`: **Original-3D-Modelle 1:1** – nicht verkleinern, nicht komprimieren (Wunsch des Nutzers: auf dem PC keine Limits). Dateiname = Name wie in `models/` des Spiels.
- Versionsnummer wie im Spiel (Start V1.0, dann +0.01) – überall eintragen (package.json „version“, Commit-Text „Siles Empire V1.0x“).
- Die .exe baut GitHub Actions (`.github/workflows/build.yml`) – Download unter **Releases** (rechts auf der Repo-Seite).
- Ordner nach der Installation auf **Englisch**: Data\ (Core/StoneAge/Antiquity/HD_Models.pak, je Epoche eine .pak), Mods\, Saves\, Screenshots\. Mods haben Vorrang vor den .pak.

## STAND (11.12.2026, 11:45)
- PC-Fassung wieder freigegeben. Installer jetzt mit **10 Sprachen** (de, en, tr, zh, ru, fr, pl, es, pt, ja); Chinesisch-Sprachdatei lädt der Build aus jrsoftware/issrc (inoffiziell). main.js übernimmt alle 10 aus settings.ini.
- Version kommt aus `game/version.txt` (Spiel V1.01) → Release „Siles Empire V1.01 (Build n)“; package.json = 1.0.1.
- Nächster Schritt: Build-Ergebnis prüfen (Actions/Releases), Installer auf Windows testen lassen (Nutzer), dann ggf. Steam-Vorbereitung.

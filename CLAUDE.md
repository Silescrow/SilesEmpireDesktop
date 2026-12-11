# ⚠️ WICHTIG – Regeln für dieses Repo (SilesEmpireDesktop)

- Immer **Deutsch** mit dem Nutzer (Erdal) reden.
- Dieses Repo baut nur die **PC-/Windows-Fassung** von Siles Empire. Der Spielcode liegt in `Silescrow/SilesEmpireGithub`, Backups in `Silescrow/Siles-Empire`. Projekte nie mischen.
- `models_hd/`: **Original-3D-Modelle 1:1** – nicht verkleinern, nicht komprimieren (Wunsch des Nutzers: auf dem PC keine Limits). Dateiname = Name wie in `models/` des Spiels.
- Versionsnummer wie im Spiel (Start V1.0, dann +0.01) – überall eintragen (package.json „version“, Commit-Text „Siles Empire V1.0x“).
- Die .exe baut GitHub Actions (`.github/workflows/build.yml`) – Download unter **Releases** (rechts auf der Repo-Seite).
- Ordner nach der Installation auf **Englisch**: Data\ (Core/StoneAge/Antiquity/HD_Models.pak, je Epoche eine .pak), Mods\, Saves\, Screenshots\. Mods haben Vorrang vor den .pak.

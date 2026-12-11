# Siles Empire – PC-Fassung (Windows)

Hier entsteht die **Windows-Installationsdatei** von Siles Empire (später auch für Steam).

- **Spielcode:** kommt immer aus `Silescrow/SilesEmpireGithub` – ein Spiel für Handy und PC, jedes Update gilt für beide.
- **3D-Modelle:** `models_hd/` enthält die **Original-Modelle 1:1** (volle Qualität, ohne Begrenzung). Das Handy lädt sie nie.
- **Bauen:** Bei jedem Push baut GitHub automatisch die Datei „Siles Empire Setup.exe“.
  Herunterladen: rechts auf der Repo-Seite unter **Releases** → neueste Version → „Siles Empire Setup.exe“.
- **Starten:** Setup ausführen → Siles Empire im Startmenü und auf dem Desktop. Vollbild, F11 wechselt Fenster/Vollbild.

- **Symbol:** goldenes „S“ mit Lorbeerkranz (`installer/icon.ico`). Installationsfenster: Inno Setup (`installer/setup.iss`), Querformat mit Bild vom Hauptbildschirm, Balken mit Prozent.

## Ordner nach der Installation (wie bei großen Studios)
```
Siles Empire\
├── Siles Empire.exe      Spiel starten
├── Data\
│   ├── Core.pak          Spielcode, Texte, Töne
│   ├── StoneAge.pak      Modelle + Bilder Steinzeit
│   ├── Antiquity.pak     Modelle Antike (später je Epoche eine .pak)
│   └── HD_Models.pak     Original-3D-Modelle 1:1
├── Mods\                 eigene Dateien – haben Vorrang vor den .pak (z. B. Mods\models\wolf.glb)
├── Saves\
├── Screenshots\
├── resources\app.asar    Startprogramm (verpackt)
└── unins000.exe          Deinstallieren
```
**Echtheits-Prüfung:** Ist Core.pak verändert oder liegt etwas in Mods\, läuft der Einzelspieler weiter – Online bleibt gesperrt.
**Bauen:** `scripts_pak.js` packt beim GitHub-Bau alles in die .pak-Dateien.

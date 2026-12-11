# Siles Empire – PC-Fassung (Windows)

Hier entsteht die **Windows-Installationsdatei** von Siles Empire (später auch für Steam).

- **Spielcode:** kommt immer aus `Silescrow/SilesEmpireGithub` – ein Spiel für Handy und PC, jedes Update gilt für beide.
- **3D-Modelle:** `models_hd/` enthält die **Original-Modelle 1:1** (volle Qualität, ohne Begrenzung). Das Handy lädt sie nie.
- **Bauen:** Bei jedem Push baut GitHub automatisch die Datei „Siles Empire Setup.exe“.
  Herunterladen: rechts auf der Repo-Seite unter **Releases** → neueste Version → „Siles Empire Setup.exe“.
- **Starten:** Setup ausführen → Siles Empire im Startmenü und auf dem Desktop. Vollbild, F11 wechselt Fenster/Vollbild.

- **Symbol:** goldenes „S“ mit Lorbeerkranz (`installer/icon.ico`). Installationsfenster: Inno Setup (`installer/setup.iss`), Querformat mit Bild vom Hauptbildschirm, Balken mit Prozent.

## Ordner nach der Installation (wie bei großen Spielen)
```
Siles Empire\
├── Siles Empire.exe      Spiel starten
├── Spieldaten\           Spielcode, models\, models_hd\ (Originale), ui\, Töne …
├── Spielstände\
├── Screenshots\
├── resources\app.asar    Startprogramm + Prüfsummen (verpackt)
└── unins000.exe          Deinstallieren
```
**Echtheits-Prüfung:** Werden Code-Dateien in `Spieldaten` verändert, läuft der Einzelspieler weiter, aber Online bleibt gesperrt.

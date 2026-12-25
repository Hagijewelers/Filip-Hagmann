# Monster-Roulette: Der Nachtkrapp
Animiertes 9:16-Video (Three.js + Canvas, gerendert mit Playwright und ffmpeg).

- `script.json` Sprechertext, `voice.py` erzeugt Stimme und Wortzeiten (`python voice.py aufnahme.mp3` richtet eine fertige Aufnahme aus)
- `main.js` Szenen, `chars.js` Figuren, `audio.py` Geräusche und Mischung
- `full.sh` rendert alles (vorher `npm install` und `python3 -m http.server 8123`)

Die Stimme im Entwurf ist ein Platzhalter (Piper, de_DE-thorsten-high; Modell nicht im Repo, Pfad in `voice.py`).

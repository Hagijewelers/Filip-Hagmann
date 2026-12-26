# Monster-Roulette: Der Nachtkrapp
Animiertes 9:16-Video (Three.js + Canvas, gerendert mit Playwright und ffmpeg).

- `script.json` Sprechertext, `voice.py` erzeugt Stimme und Wortzeiten (`python voice.py aufnahme.mp3` richtet eine fertige Aufnahme aus)
- `main.js` Szenen, `chars.js` Figuren, `audio.py` Geräusche und Mischung
- `full.sh` rendert alles (vorher `npm install` und `python3 -m http.server 8123`)

Stimme im fertigen Video: `marc.mp3` (ElevenLabs "Marc - Pleasant and Interesting"). Ohne Aufnahme nutzt `voice.py` Piper als Platzhalter (Modell nicht im Repo).

## Folge 2: Krampus
Liegt in `krampus/` und nutzt `chars.js`, `voice.py` und `render.cjs` aus diesem Ordner. Stimme: `cd krampus && python ../voice.py aufnahme.mp3`, dann `bash full.sh`.

## Folge 3: El Silbón
Liegt in `silbon/`, gleicher Ablauf wie bei Krampus. Neue Figuren stehen in `figs.js`, `pauses.json` legt die Pausen nach einzelnen Zeilen fest (Platz für das Pfeifen). Fertiges Video: `silbon-final.mp4`, Stimme: `marc.mp3`. In `timeline.json` wurde eine Wortzeit von Hand korrigiert (Zeile 5/6).

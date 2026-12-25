# braucht python3 -m http.server 8123 in diesem Ordner; 16 Teile, 4 gleichzeitig
rm -f seg*.mp4; seq 0 15 | xargs -P4 -I{} env EP=krampus/ node ../render.cjs seg {} 16 24
for i in $(seq 0 15); do echo "file seg$i.mp4"; done > l.txt
${PY:-python3} audio.py && ffmpeg -v error -y -f concat -i l.txt -i mix.wav -c:v libx264 -preset fast -crf 24 -pix_fmt yuv420p -c:a aac -b:a 160k -af loudnorm=I=-15:TP=-1.5 -ar 44100 -shortest -movflags +faststart final.mp4 && echo ALLDONE

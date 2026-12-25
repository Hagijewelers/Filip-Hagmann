for i in 0 1 2 3; do node render.cjs seg $i 4 24 & done; wait
for i in 0 1 2 3; do echo "file seg$i.mp4"; done > l.txt
../venv/bin/python audio.py && ffmpeg -v error -y -f concat -i l.txt -i mix.wav -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-15:TP=-1.5 -ar 44100 -shortest -movflags +faststart final.mp4 && ls -la final.mp4 && echo ALLDONE

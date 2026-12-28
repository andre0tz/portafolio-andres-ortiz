#!/bin/sh
set -eu
mkdir -p assets/ligeros
for slug in reel-the-old-barber intro-congreso; do
  src="assets/proyectos/$slug/$slug.mp4"
  escala=640:-2
  if [ "$slug" = reel-the-old-barber ]; then escala=-2:640; fi
  ffmpeg -loglevel error -y -ss 4 -i "$src" -t 5 -an -vf "fps=24,scale=$escala" -c:v libx264 -threads 3 -crf 25 -movflags +faststart "assets/ligeros/$slug-clip.mp4"
  ffmpeg -loglevel error -y -i "$src" -vf "scale=$escala" -c:v libx264 -threads 3 -crf 26 -c:a aac -b:a 80k -movflags +faststart "assets/ligeros/$slug.mp4"
done

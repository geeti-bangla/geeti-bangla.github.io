#!/bin/bash
# Records a tour video again. Needs playwright and ffmpeg. From the repo root: bash tools/film/film.sh all tour   or   bash tools/film/film.sh kids tour-kids
# The captions read the counts of songs and books from the pages themselves. The music is taken from the video being replaced.
set -e; T=$(mktemp -d); cp site/film/$2.mp4 $T/old.mp4
(cd site && exec python3 -m http.server 8102 >/dev/null 2>&1) & S=$!; trap 'kill $S; rm -rf "$T"' EXIT; sleep 1
node tools/film/film.cjs $1 $T/f
ffmpeg -v error -y -f concat -safe 0 -i $T/f/list.txt -vf "fps=30,scale=540:1170" -an -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p $T/v.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $T/v.mp4); O=$(python3 -c "print($D-2.5)")
ffmpeg -v error -y -i $T/v.mp4 -i $T/old.mp4 -i $T/old.mp4 -filter_complex "[1:a][2:a]acrossfade=d=2,atrim=0:$D,afade=t=out:st=$O:d=2.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 96k -movflags +faststart -shortest site/film/$2.mp4
ffmpeg -v error -y -ss 4 -i site/film/$2.mp4 -frames:v 1 -q:v 4 site/film/$2.jpg

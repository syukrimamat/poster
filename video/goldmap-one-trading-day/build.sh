#!/usr/bin/env bash
# Rebuild GOLDMAP_EA_ONE_TRADING_DAY.mp4 from source.
# Needs: ffmpeg (with zscale), python3 with numpy, opencv-python-headless, pillow, scipy.
# The four original MT5 recordings go in ./footage as rec01.MP4 .. rec04.MP4 (chronological).
set -euo pipefail
cd "$(dirname "$0")"
B=build; mkdir -p $B/frames $B/chunks
if [ ! -f $B/track.json ]; then
  for i in 1 2 3 4; do
    ffmpeg -v error -y -i footage/rec0$i.MP4 -an -vf "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=clip:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,scale=904:1966:flags=lanczos,fps=30" -c:v libx264 -crf 12 -preset fast $B/rec0$i.mp4
  done
  python3 src/prep_frames.py
fi
python3 src/audio.py $B/soundtrack.wav
TOTAL=$(python3 -c "import sys;sys.path.insert(0,'src');from cues import *;print(int(DUR*FPS))")
JOBS=${JOBS:-4}
PER=$(( (TOTAL + JOBS - 1) / JOBS ))
: > $B/chunks/list.txt
for j in $(seq 0 $((JOBS-1))); do
  a=$((j*PER)); b=$(( (j+1)*PER < TOTAL ? (j+1)*PER : TOTAL ))
  (cd src && python3 render.py chunk $a $b ../$B/chunks/c$j.mp4) &
  echo "file 'c$j.mp4'" >> $B/chunks/list.txt
done
wait
ffmpeg -v error -y -f concat -safe 0 -i $B/chunks/list.txt -c copy $B/video_only.mp4
ffmpeg -v error -y -i $B/video_only.mp4 -i $B/soundtrack.wav \
  -filter_complex "[1:a]loudnorm=I=-14:TP=-1.0:LRA=11[a]" -map 0:v -map "[a]" \
  -c:v copy -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest $B/master.mp4
ffmpeg -v error -y -i $B/master.mp4 -c:v libx264 -preset slow -crf 19 -maxrate 16M -bufsize 32M -profile:v high -level 4.2 -pix_fmt yuv420p -c:a copy -movflags +faststart GOLDMAP_EA_ONE_TRADING_DAY.mp4
echo done

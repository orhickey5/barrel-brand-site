#!/usr/bin/env bash
# Download every photo from a shared Google Photos album link.
# usage: fetch_google_photos_album.sh <album-url> <out-dir> [size]
#   size defaults to w2400-h2400 (full res for the site); use w400-h400 for quick previews.
# Needs network access to photos.app.goo.gl, photos.google.com, lh3.googleusercontent.com.
set -euo pipefail
url="$1"; out="$2"; size="${3:-w2400-h2400}"
mkdir -p "$out"
curl -sL -o "$out/page.html" -w "album page: %{http_code}\n" "$url"
grep -oE '<title>[^<]*' "$out/page.html" | sed 's/<title>/album title: /' || true
grep -oE 'https://lh3\.googleusercontent\.com/pw/[A-Za-z0-9_-]+' "$out/page.html" | sort -u > "$out/urls.txt"
echo "photos found: $(wc -l < "$out/urls.txt")"
i=0
while read -r u; do
  i=$((i+1)); n=$(printf %03d "$i")
  curl -s -o "$out/$n.jpg" "${u}=${size}" &
  if (( i % 12 == 0 )); then wait; fi
done < "$out/urls.txt"
wait
echo "downloaded to $out (files 001.jpg ... $(printf %03d "$i").jpg, in album order)"

# O'z videongizni 144p, 240p, 360p, 480p, 720p, 1080p sifatli HLS ga aylantiradi.
# Kerak: ffmpeg (https://ffmpeg.org) o'rnatilgan bo'lishi.
# Ishlatish:  .\encode.ps1 -Video "kino.mp4" -Name "mening-kinom"
# Natija:     videos\mening-kinom\master.m3u8  ->  data.js da  hls: "videos/mening-kinom/master.m3u8"
param(
  [Parameter(Mandatory = $true)][string]$Video,
  [Parameter(Mandatory = $true)][string]$Name
)
$out = Join-Path $PSScriptRoot "videos\$Name"
New-Item -ItemType Directory -Force $out | Out-Null

# balandlik, video bitreyt
$q = @(
  @(1080, "5000k"), @(720, "2800k"), @(480, "1400k"),
  @(360, "800k"),   @(240, "400k"),  @(144, "200k")
)
$n = $q.Count
$split = "[0:v]split=$n" + ((0..($n - 1) | ForEach-Object { "[v$_]" }) -join "")
$filters = @($split)
$maps = @(); $streamMap = @()
for ($i = 0; $i -lt $n; $i++) {
  $h = $q[$i][0]; $br = $q[$i][1]
  $filters += "[v$i]scale=-2:${h}[o$i]"
  $maps += @("-map", "[o$i]", "-map", "0:a:0?", "-c:v:$i", "libx264", "-b:v:$i", $br, "-c:a:$i", "aac", "-b:a:$i", "128k")
  $streamMap += "v:$i,a:$i,name:${h}p"
}
& ffmpeg -y -i $Video -filter_complex ($filters -join ";") @maps `
  -preset veryfast -g 48 -sc_threshold 0 `
  -f hls -hls_time 6 -hls_playlist_type vod `
  -master_pl_name master.m3u8 `
  -hls_segment_filename "$out\%v_%03d.ts" `
  -var_stream_map ($streamMap -join " ") "$out\%v.m3u8"

Write-Host "Tayyor: videos/$Name/master.m3u8"


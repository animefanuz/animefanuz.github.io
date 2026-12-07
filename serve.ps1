# Saytni kompyuterda sinash uchun oddiy server: http://localhost:8080
$root = $PSScriptRoot
$l = New-Object System.Net.HttpListener
$port = if ($env:PORT) { $env:PORT } else { "8080" }
$l.Prefixes.Add("http://localhost:$port/")
$l.Start()
Write-Host "Sayt ishga tushdi: http://localhost:$port"
$types = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"; ".js"="application/javascript; charset=utf-8"; ".png"="image/png"; ".jpg"="image/jpeg"; ".svg"="image/svg+xml"; ".webmanifest"="application/manifest+json"; ".mjs"="application/javascript; charset=utf-8"; ".xml"="application/xml"; ".txt"="text/plain; charset=utf-8"; ".json"="application/json"; ".mp4"="video/mp4"; ".m3u8"="application/vnd.apple.mpegurl"; ".ts"="video/mp2t" }
while ($l.IsListening) {
  $c = $l.GetContext()
  $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath.TrimStart("/"))
  if ($p -eq "" -or $p.EndsWith("/")) { $p = $p + "index.html" }
  $f = Join-Path $root $p
  if (Test-Path $f -PathType Container) { $f = Join-Path $f "index.html" }
  $ok = (Test-Path $f -PathType Leaf) -and ([IO.Path]::GetFullPath($f).StartsWith($root))
  if (-not $ok) { $c.Response.StatusCode = 404; $f = Join-Path $root "404.html" }   # GitHub Pages kabi
  if (Test-Path $f -PathType Leaf) {
    $b = [IO.File]::ReadAllBytes($f)
    $ext = [IO.Path]::GetExtension($f).ToLower()
    if ($types[$ext]) { $c.Response.ContentType = $types[$ext] }
    if ($c.Request.HttpMethod -ne "HEAD") { $c.Response.OutputStream.Write($b, 0, $b.Length) }
  }
  $c.Response.Close()
}

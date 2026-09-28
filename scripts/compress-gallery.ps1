Add-Type -AssemblyName System.Drawing

$dir = Join-Path $PSScriptRoot '..\public\gallery'
$maxSide = 1600
$quality = 82

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)

Get-ChildItem -Path $dir -Filter *.jpg -File | ForEach-Object {
  $before = [math]::Round($_.Length / 1MB, 2)
  $src = [System.Drawing.Image]::FromFile($_.FullName)
  try {
    $w = $src.Width
    $h = $src.Height
    $scale = [math]::Min(1.0, $maxSide / [math]::Max($w, $h))
    $nw = [int][math]::Round($w * $scale)
    $nh = [int][math]::Round($h * $scale)
    $bmp = New-Object System.Drawing.Bitmap($nw, $nh)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($src, 0, 0, $nw, $nh)
    $g.Dispose()
    $tmp = "$($_.FullName).tmp"
    $bmp.Save($tmp, $codec, $encParams)
    $bmp.Dispose()
    $src.Dispose()
    [System.IO.File]::Delete($_.FullName)
    [System.IO.File]::Move($tmp, $_.FullName)
  }
  catch {
    if ($src) { $src.Dispose() }
    Write-Output "FAILED $($_.Name): $($_.Exception.Message)"
    return
  }
  $after = [math]::Round((Get-Item $_.FullName).Length / 1MB, 2)
  Write-Output "$($_.Name): $before MB -> $after MB ($nw x $nh)"
}

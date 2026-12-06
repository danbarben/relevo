# Voz en castellano con las voces instaladas en Windows (WinRT). Lee src/spot/copy.json y escribe WAV.
param([string]$Root = 'C:\portfolio\relevo\video-project', [string]$VoiceName = 'Laura', [double]$Rate = 1.14)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesisStream, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*$VoiceName*" } | Select-Object -First 1
if (-not $voice) { throw "No encuentro la voz $VoiceName" }
$synth.Voice = $voice
$copy = Get-Content (Join-Path $Root 'src\spot\copy.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$out = Join-Path $Root 'public\audio\local'
New-Item -ItemType Directory -Force $out | Out-Null
$r = $Rate.ToString([Globalization.CultureInfo]::InvariantCulture)
foreach ($line in $copy.voice) {
  $text = [Security.SecurityElement]::Escape($line.text) -replace '(?<=[.?])\s+', ' <break time="180ms"/> '
  $ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-ES'><voice name='$($voice.DisplayName)'><prosody rate='$r'>$text</prosody></voice></speak>"
  $op = $synth.SynthesizeSsmlToStreamAsync($ssml)
  $task = $asTask.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream]).Invoke($null, @($op))
  $task.Wait()
  $in = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($task.Result)
  $fs = [System.IO.File]::Create((Join-Path $out "vo-$($line.id).wav"))
  $in.CopyTo($fs); $fs.Close(); $in.Close()
}
"voz $($voice.DisplayName): $($copy.voice.Count) frases"

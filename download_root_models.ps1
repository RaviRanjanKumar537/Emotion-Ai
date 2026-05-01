# PowerShell script to download face-api.js models for EmotionAI Root
$baseUrl = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights"
$modelsDir = "public/models"

if (!(Test-Path $modelsDir)) {
    New-Item -ItemType Directory -Force -Path $modelsDir
}

$files = @(
    "tiny_face_detector_model-weights_manifest.json",
    "tiny_face_detector_model-shard1",
    "face_expression_model-weights_manifest.json",
    "face_expression_model-shard1"
)

foreach ($file in $files) {
    $dest = Join-Path $modelsDir $file
    $url = "$baseUrl/$file"
    Write-Host "Downloading $file..."
    Invoke-WebRequest -Uri $url -OutFile $dest
}
Write-Host "Done! Root models ready."

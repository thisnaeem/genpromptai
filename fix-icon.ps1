# Fix Icon Script - Complete Solution
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  GenPrompt AI - Icon Fix Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Uninstall old version
Write-Host "[1/7] Checking for installed app..." -ForegroundColor Yellow
$app = Get-Package -Name "*GenPrompt*" -ErrorAction SilentlyContinue
if ($app) {
    Write-Host "  Found installed version. Uninstalling..." -ForegroundColor Yellow
    $app | Uninstall-Package -Force
    Write-Host "  ✓ Uninstalled" -ForegroundColor Green
} else {
    Write-Host "  No previous installation found" -ForegroundColor Gray
}

# Step 2: Kill Explorer to clear icon cache
Write-Host ""
Write-Host "[2/7] Clearing Windows icon cache..." -ForegroundColor Yellow
taskkill /f /im explorer.exe 2>$null | Out-Null

# Step 3: Delete icon cache files
$iconCachePath = "$env:LOCALAPPDATA\Microsoft\Windows\Explorer"
if (Test-Path $iconCachePath) {
    Get-ChildItem $iconCachePath -Filter "iconcache*.db" -Force | Remove-Item -Force -ErrorAction SilentlyContinue
    Write-Host "  ✓ Icon cache cleared" -ForegroundColor Green
}

# Delete main icon cache
$mainCache = "$env:LOCALAPPDATA\IconCache.db"
if (Test-Path $mainCache) {
    Remove-Item $mainCache -Force -ErrorAction SilentlyContinue
}

# Restart Explorer
Start-Process explorer.exe
Start-Sleep -Seconds 2

# Step 4: Clean dist folder
Write-Host ""
Write-Host "[3/7] Cleaning dist folder..." -ForegroundColor Yellow
if (Test-Path "dist") {
    Remove-Item -Recurse -Force "dist"
    Write-Host "  ✓ Dist folder cleaned" -ForegroundColor Green
}

# Step 5: Generate icons
Write-Host ""
Write-Host "[4/7] Generating icons from logo..." -ForegroundColor Yellow
node scripts/generate-icons.js
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✓ Icons generated" -ForegroundColor Green
} else {
    Write-Host "  ✗ Icon generation failed" -ForegroundColor Red
    exit 1
}

# Step 6: Build the app
Write-Host ""
Write-Host "[5/7] Building application..." -ForegroundColor Yellow
npm run build:win
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✓ Build completed" -ForegroundColor Green
} else {
    Write-Host "  ✗ Build failed" -ForegroundColor Red
    exit 1
}

# Step 7: Find and show installer
Write-Host ""
Write-Host "[6/7] Locating installer..." -ForegroundColor Yellow
$installer = Get-ChildItem "dist" -Filter "*setup.exe" -Recurse | Select-Object -First 1
if ($installer) {
    Write-Host "  ✓ Installer found: $($installer.Name)" -ForegroundColor Green
    Write-Host ""
    Write-Host "[7/7] Opening installer location..." -ForegroundColor Yellow
    explorer.exe "/select,$($installer.FullName)"
    Write-Host "  ✓ Done!" -ForegroundColor Green
} else {
    Write-Host "  ✗ Installer not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SUCCESS!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Install the app from the opened folder" -ForegroundColor White
Write-Host "2. The icon should now show correctly!" -ForegroundColor White
Write-Host ""
Write-Host "If icon still doesn't show:" -ForegroundColor Yellow
Write-Host "- Restart your computer" -ForegroundColor White
Write-Host "- Windows may need a full reboot to clear all caches" -ForegroundColor White
Write-Host ""

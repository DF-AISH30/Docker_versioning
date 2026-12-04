param (
    [Parameter(Mandatory=$true)]
    [ValidateSet("1.0", "2.0", "3.0")]
    [string]$Version
)

Write-Host "Switching Expense Tracker to v$Version..." -ForegroundColor Cyan

# Set the version tag for Docker Compose and recreate only api & frontend
$env:APP_VERSION = $Version
docker compose up -d --no-build

Write-Host "`nCurrent running stack:" -ForegroundColor Green
docker compose ps
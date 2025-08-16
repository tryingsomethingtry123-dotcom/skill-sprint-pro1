# PowerShell script to copy all updated files
# Run this script after cloning your repository

# Set the source directory (current project)
$sourceDir = "C:\Users\mdyus\Downloads\skill-sprint-pro-main\skill-sprint-pro-main"

# Set the destination directory (your cloned repository)
# Change this to match where you cloned your repository
$destDir = "C:\Users\mdyus\Documents\skill-sprint-pro"

Write-Host "Copying files from $sourceDir to $destDir..."

# Create destination directory if it doesn't exist
if (!(Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force
    Write-Host "Created destination directory: $destDir"
}

# Copy all files and folders
try {
    Copy-Item -Path "$sourceDir\*" -Destination $destDir -Recurse -Force
    Write-Host "Files copied successfully!"
    Write-Host "You can now open GitHub Desktop and commit these changes."
} catch {
    Write-Host "Error copying files: $($_.Exception.Message)"
    Write-Host "Please make sure the destination directory exists and you have permission to write to it."
}

Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

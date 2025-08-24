# Script pour corriger automatiquement tous les fichiers TypeScript/TSX corrompus
# Remplace les imports concaténés par des imports séparés

Write-Host "🔧 Correction automatique de tous les fichiers corrompus..." -ForegroundColor Yellow

# Trouver tous les fichiers TypeScript/TSX
$files = Get-ChildItem -Path . -Recurse -Include "*.ts", "*.tsx" | Where-Object { 
    $_.FullName -notlike "*node_modules*" -and 
    $_.FullName -notlike "*.next*" -and
    $_.FullName -notlike "*fix-all-files.ps1*"
}

$totalFiles = $files.Count
$fixedFiles = 0

Write-Host "📁 Traitement de $totalFiles fichiers..." -ForegroundColor Cyan

foreach ($file in $files) {
    try {
        $content = Get-Content $file.FullName -Raw -Encoding UTF8
        $originalContent = $content
        
        # Correction 1: Séparer les imports concaténés
        $content = $content -replace 'import\s+([^"]+)"([^"]+)"import', "import `$1`"`$2`"`nimport"
        $content = $content -replace 'import\s+([^"]+)"([^"]+)"import', "import `$1`"`$2`"`nimport"
        $content = $content -replace 'import\s+([^"]+)"([^"]+)"import', "import `$1`"`$2`"`nimport"
        $content = $content -replace 'import\s+([^"]+)"([^"]+)"import', "import `$1`"`$2`"`nimport"
        $content = $content -replace 'import\s+([^"]+)"([^"]+)"import', "import `$1`"`$2`"`nimport"
        
        # Correction 2: Séparer "use client" des imports
        $content = $content -replace '"use client"import', '"use client"`nimport'
        $content = $content -replace '"use client";import', '"use client";`nimport'
        $content = $content -replace "'use client'import", "'use client'`nimport"
        
        # Correction 3: Ajouter des sauts de ligne après les imports
        $content = $content -replace 'import\s+([^"]+)"([^"]+)"([^`n])', "import `$1`"`$2`"`n`$3"
        
        # Correction 4: Séparer les déclarations
        $content = $content -replace 'export\s+default\s+function', "`n`nexport default function"
        $content = $content -replace 'export\s+function', "`n`nexport function"
        $content = $content -replace 'const\s+([^=]+)=', "`nconst `$1 ="
        
        # Correction 5: Nettoyer les espaces multiples
        $content = $content -replace '\s+', ' '
        $content = $content -replace '^\s+', ''
        $content = $content -replace '\s+$', ''
        
        # Si le contenu a changé, sauvegarder le fichier
        if ($content -ne $originalContent) {
            Set-Content -Path $file.FullName -Value $content -Encoding UTF8 -NoNewline
            $fixedFiles++
            Write-Host "✅ Corrigé: $($file.Name)" -ForegroundColor Green
        }
        
    } catch {
        Write-Host "❌ Erreur avec $($file.Name): $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "`n🎉 Correction terminée !" -ForegroundColor Green
Write-Host "📊 Fichiers traités: $totalFiles" -ForegroundColor Cyan
Write-Host "🔧 Fichiers corrigés: $fixedFiles" -ForegroundColor Green

Write-Host "`n🚀 Redémarrez maintenant le serveur de développement:" -ForegroundColor Yellow
Write-Host "npm run dev" -ForegroundColor White

# Test des métriques ERP - Vraies données depuis la base
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Test des Métriques ERP - Vraies Données" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Test de l'API des métriques
Write-Host "🔍 Test de l'API des métriques..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/metrics" -Method Get
    Write-Host "✅ API accessible et données récupérées !" -ForegroundColor Green
    Write-Host ""
    
    # Affichage des métriques
    Write-Host "📊 MÉTRIQUES RÉCUPÉRÉES :" -ForegroundColor Magenta
    Write-Host "================================" -ForegroundColor Magenta
    
    $totals = $response.totals
    
    # Métriques principales
    Write-Host "🏷️  PRODUITS:" -ForegroundColor Blue
    Write-Host "   Total: $($totals.total_products)" -ForegroundColor White
    Write-Host ""
    
    Write-Host "👥 CLIENTS:" -ForegroundColor Blue
    Write-Host "   Total: $($totals.total_clients)" -ForegroundColor White
    Write-Host ""
    
    Write-Host "🛒 COMMANDES:" -ForegroundColor Blue
    Write-Host "   Total: $($totals.total_orders)" -ForegroundColor White
    Write-Host "   En attente: $($totals.pending_orders)" -ForegroundColor Yellow
    Write-Host "   Livrées: $($totals.completed_orders)" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "📄 FACTURES:" -ForegroundColor Blue
    Write-Host "   Total: $($totals.total_invoices)" -ForegroundColor White
    Write-Host "   Payées: $($totals.paid_invoices)" -ForegroundColor Green
    Write-Host "   En attente: $($totals.pending_invoices)" -ForegroundColor Yellow
    Write-Host ""
    
    Write-Host "💳 PAIEMENTS:" -ForegroundColor Blue
    Write-Host "   Total: $($totals.total_payments)" -ForegroundColor White
    Write-Host ""
    
    Write-Host "💰 CHIFFRE D'AFFAIRES:" -ForegroundColor Blue
    Write-Host "   Total: $([math]::Round($totals.total_revenue, 2)) €" -ForegroundColor Green
    Write-Host ""
    
    # Vérification des données
    Write-Host "🔍 VÉRIFICATION DES DONNÉES :" -ForegroundColor Magenta
    Write-Host "================================" -ForegroundColor Magenta
    
    if ($totals.total_products -gt 0) {
        Write-Host "✅ Produits: $($totals.total_products) trouvés" -ForegroundColor Green
    } else {
        Write-Host "❌ Produits: Aucun produit trouvé" -ForegroundColor Red
    }
    
    if ($totals.total_clients -gt 0) {
        Write-Host "✅ Clients: $($totals.total_clients) trouvés" -ForegroundColor Green
    } else {
        Write-Host "❌ Clients: Aucun client trouvé" -ForegroundColor Red
    }
    
    if ($totals.total_orders -gt 0) {
        Write-Host "✅ Commandes: $($totals.total_orders) trouvées" -ForegroundColor Green
    } else {
        Write-Host "❌ Commandes: Aucune commande trouvée" -ForegroundColor Red
    }
    
    if ($totals.total_invoices -gt 0) {
        Write-Host "✅ Factures: $($totals.total_invoices) trouvées" -ForegroundColor Green
    } else {
        Write-Host "❌ Factures: Aucune facture trouvée" -ForegroundColor Red
    }
    
    Write-Host ""
    Write-Host "🎯 VOTRE SIDEBAR AFFICHERA MAINTENANT :" -ForegroundColor Cyan
    Write-Host "   Produits: $($totals.total_products)" -ForegroundColor White
    Write-Host "   Clients: $($totals.total_clients)" -ForegroundColor White
    Write-Host "   Factures: $($totals.total_invoices)" -ForegroundColor White
    Write-Host "   Commandes: $($totals.total_orders)" -ForegroundColor White
    Write-Host "   Paiements: $($totals.total_payments)" -ForegroundColor White
    Write-Host "   Notifications: $($totals.pending_orders)" -ForegroundColor White
    
} catch {
    Write-Host "❌ Erreur lors du test de l'API: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 Vérifiez que :" -ForegroundColor Yellow
    Write-Host "   1. Le serveur Laravel est démarré sur http://127.0.0.1:8000" -ForegroundColor White
    Write-Host "   2. La base de données MySQL est accessible" -ForegroundColor White
    Write-Host "   3. Les migrations et seeders ont été exécutés" -ForegroundColor White
}

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

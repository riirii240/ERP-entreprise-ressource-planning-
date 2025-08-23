-- Test des données dans la base ERP
-- Exécutez ces requêtes pour vérifier que vos données sont bien présentes

-- 1. Vérifier le nombre de produits
SELECT 
    'Produits' as categorie,
    COUNT(*) as total,
    SUM(quantity) as stock_total
FROM products;

-- 2. Vérifier le nombre de clients
SELECT 
    'Clients' as categorie,
    COUNT(*) as total
FROM clients;

-- 3. Vérifier le nombre de commandes
SELECT 
    'Commandes' as categorie,
    COUNT(*) as total,
    COUNT(CASE WHEN statut = 'en_attente' THEN 1 END) as en_attente,
    COUNT(CASE WHEN statut = 'livree' THEN 1 END) as livrees
FROM orders;

-- 4. Vérifier le nombre de factures
SELECT 
    'Factures' as categorie,
    COUNT(*) as total,
    COUNT(CASE WHEN statut = 'payee' THEN 1 END) as payees,
    COUNT(CASE WHEN statut = 'en_attente' THEN 1 END) as en_attente,
    SUM(CASE WHEN statut = 'payee' THEN montant_ttc ELSE 0 END) as chiffre_affaires
FROM invoices;

-- 5. Vérifier le nombre de paiements
SELECT 
    'Paiements' as categorie,
    COUNT(*) as total,
    SUM(montant) as total_paye
FROM payments;

-- 6. Vérifier les produits avec leur stock
SELECT 
    name as produit,
    sku,
    quantity as stock,
    price as prix,
    category as categorie
FROM products
ORDER BY quantity ASC;

-- 7. Vérifier les commandes récentes
SELECT 
    o.id as commande_id,
    CONCAT(c.nom, ' ', c.prenom) as client,
    o.statut,
    o.total_ttc,
    o.date_commande,
    o.created_at
FROM orders o
JOIN clients c ON o.client_id = c.id
ORDER BY o.created_at DESC
LIMIT 10;

-- 8. Vérifier les factures récentes
SELECT 
    id as facture_id,
    numero_facture,
    statut,
    montant_ht,
    montant_tva,
    montant_ttc,
    created_at
FROM invoices
ORDER BY created_at DESC
LIMIT 10;

-- 9. Résumé global
SELECT 
    (SELECT COUNT(*) FROM products) as total_produits,
    (SELECT COUNT(*) FROM clients) as total_clients,
    (SELECT COUNT(*) FROM orders) as total_commandes,
    (SELECT COUNT(*) FROM invoices) as total_factures,
    (SELECT COUNT(*) FROM payments) as total_paiements,
    (SELECT SUM(montant_ttc) FROM invoices WHERE statut = 'payee') as chiffre_affaires_total;

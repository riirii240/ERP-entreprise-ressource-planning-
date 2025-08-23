<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        $clients = [
            // Clients français
            [
                'nom' => 'Dupont',
                'prenom' => 'Jean',
                'email' => 'jean.dupont@email.com',
                'telephone' => '+33 1 23 45 67 89',
                'adresse' => '123 Rue de la Paix',
                'ville' => 'Paris',
                'pays' => 'France'
            ],
            [
                'nom' => 'Martin',
                'prenom' => 'Sophie',
                'email' => 'sophie.martin@email.com',
                'telephone' => '+33 2 34 56 78 90',
                'adresse' => '456 Avenue des Champs',
                'ville' => 'Lyon',
                'pays' => 'France'
            ],
            [
                'nom' => 'Bernard',
                'prenom' => 'Pierre',
                'email' => 'pierre.bernard@email.com',
                'telephone' => '+33 3 45 67 89 01',
                'adresse' => '789 Boulevard Central',
                'ville' => 'Marseille',
                'pays' => 'France'
            ],
            [
                'nom' => 'Petit',
                'prenom' => 'Marie',
                'email' => 'marie.petit@email.com',
                'telephone' => '+33 4 56 78 90 12',
                'adresse' => '321 Rue du Commerce',
                'ville' => 'Toulouse',
                'pays' => 'France'
            ],
            
            // Clients américains
            [
                'nom' => 'Smith',
                'prenom' => 'John',
                'email' => 'john.smith@email.com',
                'telephone' => '+1 555 123 4567',
                'adresse' => '456 Main Street',
                'ville' => 'New York',
                'pays' => 'USA'
            ],
            [
                'nom' => 'Johnson',
                'prenom' => 'Sarah',
                'email' => 'sarah.johnson@email.com',
                'telephone' => '+1 555 234 5678',
                'adresse' => '789 Oak Avenue',
                'ville' => 'Los Angeles',
                'pays' => 'USA'
            ],
            [
                'nom' => 'Williams',
                'prenom' => 'Michael',
                'email' => 'michael.williams@email.com',
                'telephone' => '+1 555 345 6789',
                'adresse' => '123 Pine Street',
                'ville' => 'Chicago',
                'pays' => 'USA'
            ],
            [
                'nom' => 'Brown',
                'prenom' => 'Emily',
                'email' => 'emily.brown@email.com',
                'telephone' => '+1 555 456 7890',
                'adresse' => '567 Elm Street',
                'ville' => 'Houston',
                'pays' => 'USA'
            ],
            
            // Clients allemands
            [
                'nom' => 'Müller',
                'prenom' => 'Hans',
                'email' => 'hans.mueller@email.com',
                'telephone' => '+49 30 123 4567',
                'adresse' => '789 Hauptstraße',
                'ville' => 'Berlin',
                'pays' => 'Germany'
            ],
            [
                'nom' => 'Schmidt',
                'prenom' => 'Anna',
                'email' => 'anna.schmidt@email.com',
                'telephone' => '+49 40 234 5678',
                'adresse' => '456 Musterstraße',
                'ville' => 'Hamburg',
                'pays' => 'Germany'
            ],
            [
                'nom' => 'Weber',
                'prenom' => 'Thomas',
                'email' => 'thomas.weber@email.com',
                'telephone' => '+49 89 345 6789',
                'adresse' => '123 Bahnhofstraße',
                'ville' => 'Munich',
                'pays' => 'Germany'
            ],
            
            // Clients canadiens
            [
                'nom' => 'Tremblay',
                'prenom' => 'Jean',
                'email' => 'jean.tremblay@email.com',
                'telephone' => '+1 514 123 4567',
                'adresse' => '456 Rue Sainte-Catherine',
                'ville' => 'Montreal',
                'pays' => 'Canada'
            ],
            [
                'nom' => 'Gagnon',
                'prenom' => 'Marie',
                'email' => 'marie.gagnon@email.com',
                'telephone' => '+1 416 234 5678',
                'adresse' => '789 Queen Street West',
                'ville' => 'Toronto',
                'pays' => 'Canada'
            ],
            
            // Clients suisses
            [
                'nom' => 'Meyer',
                'prenom' => 'Hans',
                'email' => 'hans.meyer@email.com',
                'telephone' => '+41 44 123 4567',
                'adresse' => '123 Bahnhofstrasse',
                'ville' => 'Zurich',
                'pays' => 'Switzerland'
            ],
            [
                'nom' => 'Fischer',
                'prenom' => 'Anna',
                'email' => 'anna.fischer@email.com',
                'telephone' => '+41 31 234 5678',
                'adresse' => '456 Marktgasse',
                'ville' => 'Bern',
                'pays' => 'Switzerland'
            ],
            
            // Clients belges
            [
                'nom' => 'Peeters',
                'prenom' => 'Jan',
                'email' => 'jan.peeters@email.com',
                'telephone' => '+32 2 123 4567',
                'adresse' => '789 Rue de la Loi',
                'ville' => 'Brussels',
                'pays' => 'Belgium'
            ],
            [
                'nom' => 'Janssens',
                'prenom' => 'Marie',
                'email' => 'marie.janssens@email.com',
                'telephone' => '+32 3 234 5678',
                'adresse' => '456 Meir',
                'ville' => 'Antwerp',
                'pays' => 'Belgium'
            ]
        ];

        foreach ($clients as $client) {
            Client::updateOrCreate(
                ['email' => $client['email']],
                $client
            );
        }
    }
}

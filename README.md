# NigerShop

Plateforme web de commerce électronique destinée aux petits et grands
commerçants du Niger.

> Projet personnel en cours de développement : la première version n'est
> pas encore en ligne.

## Fonctionnalités prévues (MVP)

- Comptes clients, vendeurs et administrateurs
- Boutiques et catalogue de produits (validation par un administrateur)
- Panier et commandes, découpées par boutique
- Avis, messagerie client-vendeur, support
- Tableaux de bord et statistiques
- Paiement et livraison (à venir)

Interface en français, prix en FCFA (XOF). Choix de la langue prévu dans une
version ultérieure.

## Stack technique

Laravel 13 · Inertia.js 3 · React JS · Tailwind CSS · MySQL · PHPUnit

## Installation
```bash
    git clone <URL_DU_DEPOT>
    cd NigerShop
    composer install
    npm install
    cp .env.example .env
    php artisan key:generate
    # renseigner la base de données dans .env, puis :
    php artisan migrate
    composer run dev
```

## Contribution

Projet personnel : les contributions ne sont pas acceptées pour le moment.

## Licence

Tous droits réservés. Voir le fichier [LICENSE](LICENSE).

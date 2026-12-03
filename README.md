# MATA-PAY — prototype client

Prototype privé de démonstration de l’application MATA-PAY : épargne, carte Mobikisi et simulation de crédit.

## Branche de travail

- Branche active : `refont-professionnelle`.
- Les évolutions de cette refonte restent sur cette branche ; ne pas publier directement sur `main`.
- Les opérations et montants visibles dans le prototype sont fictifs.

## Liaison au backend central

Dans **Mon compte → Connexion sécurisée à MATA-PAY** :

1. Saisir uniquement l’origine HTTPS du backend (ex. `https://api.exemple.com`), sans chemin `/api/v1`, identifiants, paramètres ou jeton.
2. Appuyer sur **Vérifier la connexion**.
3. L’interface appelle `GET /api/v1/health` et vérifie que le service est bien `MATA-PAY ADMIN API`, que le mode est `simulation-only` et que PostgreSQL est disponible.
4. L’origine API est mémorisée localement sur l’appareil. Aucun mot de passe, profil client, cookie, jeton ou historique n’est transmis par ce contrôle.

Le serveur doit autoriser l’origine exacte du site client dans `CORS_ALLOWED_ORIGINS`. La vérification de santé n’est pas une connexion à un compte client et ne synchronise pas les données.

## Limites fonctionnelles et sécurité

- Les profils, photos, dépôts de démonstration et historiques restent locaux au navigateur.
- Les données client ne sont pas encore stockées dans le backend.
- Les écrans d’épargne, Mobikisi et crédit ne déclenchent aucune opération financière réelle.
- Le backend ADMIN ne doit pas servir de répertoire de comptes clients : les identités et sessions client doivent être développées dans un domaine séparé.
- Ne jamais saisir de vraies données financières ou documents d’identité dans ce prototype.

## Vérification technique

La commande `node scripts/validate-prototype.cjs` vérifie les éléments structurels, les ressources locales, la syntaxe JavaScript et les garde-fous de la liaison API. Ces contrôles ne remplacent pas des essais dans un navigateur mobile.

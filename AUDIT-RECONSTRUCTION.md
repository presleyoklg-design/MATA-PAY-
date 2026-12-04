# MATA-PAY — reconstruction stable (04/12/2026)

## Point de départ protégé
- Branche de travail : `reconstruction-stable-2026-12-04`
- Base : `main`
- Le site publié sur GitHub Pages n'est pas modifié par cette branche.
- Le fichier `index.html` de départ est conservé sans modification dans ce premier commit de travail.

## Constat technique vérifié
- La page actuelle contient ses styles et scripts principaux en ligne.
- Les anciens fichiers `assets/js/app.js` et `assets/js/credit.js` ne doivent pas être ajoutés directement à la page actuelle : ils attendent des éléments DOM absents de la version actuelle.
- La branche historique `sauvegarde-refonte-avec-photos-2026-12-02` contient des écrans et champs utiles (profil, documents, historique catégorisé, simulation d'administration de crédit), mais son administration est une démonstration locale et non le véritable MATA-PAY Admin.
- Les données conservées dans le navigateur (`localStorage`) ne sont pas une base centrale synchronisée.
- Le dépôt ne démontre pas qu'un backend sécurisé et opérationnel est connecté par défaut.

## Règles de reconstruction
1. Préserver la version publiée et effectuer les changements uniquement sur cette branche jusqu'à validation.
2. Garder MATA-PAY Client et MATA-PAY Admin comme deux interfaces distinctes.
3. Ne pas réutiliser aveuglément les anciens scripts ; adapter chaque fonction à la structure DOM actuelle.
4. Les opérations d'épargne, de paiement et de crédit restent simulées. Ne jamais collecter de vraies données d'identité ou financières dans ce prototype.
5. Ne déclarer aucune fonction « opérationnelle » avant test sur mobile et ordinateur.
6. PostgreSQL + Prisma restent la cible backend décidée, mais ne pas afficher une connexion backend comme active avant configuration et tests.

## Priorités de remise
- P0 : stabilité du chargement, navigation, responsive mobile/ordinateur, absence d'erreurs JavaScript bloquantes.
- P1 : cohérence des écrans Client, Mobikisi, épargne, historique, profil et reçus de démonstration.
- P2 : interface Admin séparée avec rôles, permissions et journalisation en mode démonstration.
- P3 : intégration backend sécurisée et tests, hors périmètre d'une simple publication statique.

## Contrôles
Exécuter `node scripts/validate-prototype.cjs` avant chaque publication. Le contrôle est statique : il ne remplace pas un test réel dans un navigateur.

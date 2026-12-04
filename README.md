# MATA-PAY Client

Prototype web mobile-first de présentation de l'expérience client MATA-PAY.

## Accès

- Version actuellement publiée : https://presleyoklg-design.github.io/MATA-PAY-/
- Branche de travail : `stabilisation-pwa-client-2026-12-04`

## Parcours présentés

- Accueil et navigation adaptée au mobile.
- Épargne simple, épargne bloquée et contributions Mobikisi simulées.
- Calendrier et pointages de démonstration.
- Carte Mobikisi numérique de démonstration.
- Simulation de crédit et suivi fictif d'un dossier.
- Historique local et reçu imprimable.

## Inscription client — intégration en cours

La branche de travail contient maintenant le formulaire de création de compte et de connexion vers l'API centrale :

- création unique du compte avec téléphone, e-mail et mot de passe ;
- enregistrement des informations personnelles dans PostgreSQL via le backend ;
- compte créé avec le statut `PENDING_REVIEW` ;
- connexion uniquement après activation administrative ;
- jeton de session conservé en mémoire dans la page, pas dans le stockage local.

Pour activer ce parcours, le serveur API doit être déployé en HTTPS, PostgreSQL configuré et les migrations appliquées. Dans « Mon compte », l'utilisateur saisit l'origine HTTPS fournie par l'administrateur puis vérifie la connexion.

**Cette intégration n'est pas encore publiée sur la version publique GitHub Pages.** Le site actuellement publié sur `main` ne doit pas être présenté comme acceptant des inscriptions réelles tant que les branches ne sont pas validées et déployées.

## Installation PWA

Le projet comprend un manifeste Web et un service worker. Le cache hors ligne conserve la coque de l'application et les scripts essentiels, puis met en cache les ressources statiques consultées. Le premier chargement et les images non encore consultées nécessitent une connexion.

## Limites à présenter clairement

- Les comptes clients sont destinés aux personnes majeures (18 ans et plus) ; l'âge est contrôlé côté serveur.
- Les opérations d'épargne, de carte, de crédit, les paiements, dépôts et retraits restent simulés.
- Aucun fonds réel n'est accepté, conservé ou transféré.
- Les reçus et références de démonstration n'ont aucune valeur financière ou contractuelle.
- Aucun justificatif d'identité n'est transmis à l'API actuelle ; la vérification SMS/e-mail et le KYC restent à intégrer.
- Le parcours d'inscription ne doit pas être ouvert au public avant revue de sécurité et configuration de production.

## Contrôle avant présentation

1. Ouvrir le site sur Android avec une connexion stable.
2. Parcourir Accueil, Épargne, Mobikisi, Crédit, Compte et Historique.
3. Vérifier la sélection des formules et les pointages du calendrier.
4. Effectuer une simulation de crédit, puis consulter le dossier fictif.
5. Tester le geste horizontal dans le diaporama Épargne.
6. Installer la PWA depuis le navigateur et tester un rechargement hors ligne après le premier chargement.

Ne saisir aucune donnée personnelle réelle dans une démonstration non déployée.

# MATA-PAY Client

Prototype web mobile-first de présentation de l'expérience client MATA-PAY.

## Accès

- Version actuellement publiée : https://presleyoklg-design.github.io/MATA-PAY-/
- Branche de travail : `stabilisation-pwa-client-2026-12-04`
- API centrale déjà hébergée : `https://mata-pay-admin-api-33bj.onrender.com`

## Parcours présentés

- Accueil et navigation adaptée au mobile.
- Épargne simple, épargne bloquée et contributions Mobikisi simulées.
- Calendrier et pointages de démonstration.
- Carte Mobikisi numérique de démonstration.
- Simulation de crédit et suivi fictif d'un dossier.
- Historique local et reçu imprimable.

## Inscription client — intégration de l'API centrale

La branche de travail est raccordée au domaine client du backend MATA-PAY :

- création unique d'un compte avec nom, téléphone et mot de passe, avec vérification au choix par e-mail ou par SMS ;
- parcours sans e-mail via `/customers/register-phone`, `/customers/verify-phone` et `/customers/resend-phone-verification` ;
- connexion par e-mail ou par numéro de téléphone vérifié ;
- contrôle de majorité (18 ans minimum) dans le navigateur **et côté serveur** ;
- stockage du compte et du profil dans PostgreSQL ;
- envoi d'un code à usage unique par e-mail ou SMS selon la méthode choisie ;
- confirmation du code avant activation du compte ;
- session client distincte des sessions ADMIN, avec jeton conservé uniquement en mémoire ;
- déconnexion avec révocation de la session en base.

L'origine du backend est préconfigurée dans « Mon compte ». Le bouton « Vérifier la connexion » contrôle l'état du serveur et de PostgreSQL.

**Cette intégration n'est pas encore publiée sur la version publique GitHub Pages.** Le parcours SMS exige que la branche backend contenant Textbee soit déployée, qu'une clé API Textbee et un appareil Android actif soient configurés côté serveur. Le mode test n'envoie qu'aux numéros explicitement autorisés. Le téléphone iPhone du Super Administrateur ne remplace pas cette passerelle Android. Elle se trouve dans la branche de travail. Le site public sur `main` ne doit pas encore être présenté comme acceptant les inscriptions réelles.

## Installation PWA

Le projet comprend un manifeste Web et un service worker. Le cache hors ligne conserve la coque de l'application et les scripts essentiels, puis met en cache les ressources statiques consultées. Le premier chargement et les images non encore consultées nécessitent une connexion.

## Limites à présenter clairement

- Les comptes sont réservés aux personnes majeures (18 ans et plus).
- La confirmation e-mail active le compte client ; l'envoi réel du code dépend de la configuration du fournisseur de messagerie côté serveur.
- Les opérations d'épargne, de carte, de crédit, les paiements, dépôts et retraits restent simulés.
- Aucun fonds réel n'est accepté, conservé ou transféré.
- Les reçus et références de démonstration n'ont aucune valeur financière ou contractuelle.
- Aucun justificatif d'identité ni photo de pièce n'est envoyé à l'API actuelle ; le KYC et le contrôle documentaire restent à intégrer dans un flux sécurisé.
- Le parcours d'inscription ne doit pas être ouvert au public avant revue de sécurité et validation de l'envoi des e-mails.

## Contrôle avant présentation

1. Ouvrir le site sur Android avec une connexion stable.
2. Parcourir Accueil, Épargne, Mobikisi, Crédit, Compte et Historique.
3. Vérifier la sélection des formules et les pointages du calendrier.
4. Effectuer une simulation de crédit, puis consulter le dossier fictif.
5. Tester le geste horizontal dans le diaporama Épargne.
6. Installer la PWA depuis le navigateur et tester un rechargement hors ligne après le premier chargement.

Ne saisir aucune donnée personnelle réelle dans une démonstration non déployée.

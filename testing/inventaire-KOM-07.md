# Inventaire de test : KOM-07 · Authentification · frontend

Source : https://app.notion.com/p/fa530b11ec3d82a69c5081b990717173
Doctrine appliquée : `docs/testing-strategy.md`. Codes d'erreur lus dans `src/types/apiContract.ts`.

Paquets repris tels quels depuis le ticket, dans son ordre. Une ligne par RM, ou par groupe de RM quand le ticket les groupe lui-même.

### 1. Page d'accueil

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM1 | Session `null` → l'accueil choisit l'état non connecté (message d'accueil, boutons « Se connecter » / « Créer un compte » dans le header) | 🟢 | La décision « quelle variante d'accueil afficher » selon `Session` est du code à nous. Le texte et les boutons eux-mêmes sont du rendu statique, à ne pas tester. Le cas réel « l'API renvoie `null` » est confirmé par les smokes RM5 et RM31. | Unitaire, test-first |
| RM2 | Utilisateur connecté → titre « Qu'as-tu fait de beau aujourd'hui, {prénom} ? » composé à partir de `SessionUser.name` | 🟢 | Composition d'un texte à partir d'une donnée : fonction pure. La présence réelle de la session est confirmée par le smoke RM8, RM12, qui finit sur l'accueil connecté. | Unitaire, test-first |
| RM15 | Clic sur « ViDev » dans le footer → la chaîne YouTube s'ouvre dans un nouvel onglet | 🔴 | L'ouverture dans un nouvel onglet est un comportement du navigateur (`target="_blank"`), aucune logique à nous. | Manuel (smoke navigateur) |

### 2. Navigation entre les pages

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM6 | Clic sur « Créer un compte » → on arrive sur la page de signup | 🔴 | Navigation réellement effectuée par React Router dans le navigateur. Aucune décision à nous à isoler. | Manuel (smoke navigateur) |
| RM7 | Clic sur « Se connecter » → on arrive sur la page de signin | 🔴 | Même raison que RM6 : navigation réelle, comportement de React Router. | Manuel (smoke navigateur) |

### 3. Formulaire d'authentification

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM32 | Signin : le bouton « Me connecter » est désactivé tant qu'un des 2 champs est vide | 🟢 | Décision d'état du bouton à partir des valeurs saisies : fonction pure. « Aucune requête ne part » découle du bouton désactivé, qui est un comportement navigateur déjà couvert par le smoke RM16. | Unitaire, test-first |
| RM33 | Signup : le bouton « Créer un compte » est désactivé tant que prénom, email ou mot de passe est vide ; un prénom fait uniquement d'espaces compte comme vide | 🟢 | Décision d'état + trim du prénom : fonction pure. La coexistence avec la validation à la soumission se teste au même niveau. | Unitaire, test-first |
| RM10, RM11, RM20 | Signup : prénom trimé non vide, email bien formé, mot de passe ≥ 8 caractères. Signin : aucun critère de format | 🟢 | Validation client : code à nous. Le cas signin (aucun format vérifié) se teste aussi en unitaire : toute saisie non vide passe. | Unitaire, test-first |
| RM30 | Signup : les erreurs de format apparaissent à la 1re soumission, puis se mettent à jour pendant la saisie | 🟠 | Tranche à nous : la décision « quelles erreurs montrer selon formulaire déjà soumis ou non, et valeurs courantes ». Tranche réelle : l'affichage sous le champ et sa mise à jour au fil de la frappe (rendu React, état du formulaire), qui peut casser avec une logique correcte. | Unitaire (décision d'affichage) + smoke manuel |
| RM17 | Appel signin / signup en cours → bouton désactivé, libellé remplacé par un spinner, texte aria « Connexion en cours » / « Création du compte en cours » | 🟠 | Tranche à nous : à partir de « requête en cours » et du mode (signin/signup), décider bouton désactivé + texte aria. Tranche réelle : l'état « en cours » vient de la vraie requête, et le spinner / texte non visible relèvent du rendu. | Unitaire (décision d'état et texte aria) + smoke manuel |
| RM16 | Double-clic sur le bouton → une seule requête part | 🔴 | Le ticket dit que c'est le bouton désactivé de RM17 qui le garantit : ce qui est vérifié, c'est que le navigateur bloque le 2e clic après le re-rendu. Peut échouer alors que notre décision d'état est correcte (2e clic avant le re-rendu). | Manuel (smoke navigateur, compter les requêtes dans l'onglet Réseau) |
| RM9, RM13 | Erreur métier : `EMAIL_ALREADY_EXISTS` → message affiché sous le champ Email ; `INVALID_CREDENTIALS` (et tout autre code) → message global, sans dire quel champ est faux. Le texte affiché est `ApiError.message`, fourni par le serveur | 🟢 | Reformulée du point de vue du front : l'unicité de l'email et la vérification des identifiants sont des règles backend, le front vérifie sa réaction au `code` de l'`ApiError`. Le routage code → emplacement est du code à nous, et les 2 codes sont déclarés dans le contrat. Décision utilisateur : le texte vient du serveur (`ApiError.message`, « déjà prêt à afficher » selon le contrat), le front ne le réécrit pas. | Unitaire, test-first |
| RM8, RM12 | Signup ou signin réussi → retour sur l'accueil, connecté | 🔴 | Vrai compte créé / vraie session posée par l'API, cookie cross-origin joint par le navigateur (contrainte technique 3, `credentials: 'include'`), navigation réelle. Rien de cela n'est notre logique : un mock simulerait exactement ce qu'on veut vérifier. | Manuel (smoke navigateur) |

### 4. Le toast d'arrivée

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM3, RM4 | Arrivée après signup → « Bienvenue {prénom}, ton compte est créé. » ; après signin → « Content de te revoir {prénom}. » | 🟠 | Tranche à nous : choisir le message à partir de la page d'origine (signup/signin) et du prénom, fonction pure. Tranche réelle (contrainte technique 2) : transporter l'origine de la page de formulaire jusqu'à l'accueil, et l'affichage du toast par Sonner. | Unitaire (choix du message) + smoke manuel |
| RM24, RM25 | Pas de toast après rechargement ou « retour » navigateur ; pas de toast quand un utilisateur à session persistée ouvre directement l'accueil | 🟠 | Tranche à nous : « pas d'origine → aucun toast ». Tranche réelle, qui porte l'essentiel du risque : l'effacement de l'origine après usage (contrainte technique 2) face au rechargement et à l'historique du navigateur. Une info stockée dans l'état de l'historique, par exemple, survit au rechargement alors que la logique est correcte. | Unitaire (absence d'origine) + smoke manuel |

### 5. Sign out et fin de session

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM5 | Clic sur « Déconnexion » → session fermée, accueil en non connecté, sans modale ni toast | 🔴 | Fermeture réelle de la session par l'API et cookie cross-origin (contrainte technique 3). Le passage en non connecté repose sur la décision RM1, déjà en unitaire ; ce qui reste à vérifier ici est le branchement réel. | Manuel (smoke navigateur) |
| RM31 | Session expirée → au prochain chargement, accueil en non connecté, sans message | 🔴 | L'expiration est décidée par le backend (Better Auth) et le cookie. La réaction à `Session` `null` est couverte par RM1 en unitaire ; ici on vérifie la vraie réponse de l'API. | Manuel (smoke navigateur, session expirée ou cookie supprimé) |

## Récap

**Test unitaire automatisé (→ `unit-test-writer`)**
- RM1 : variante d'accueil selon `Session` (`null` → non connecté).
- RM2 : composition du titre avec le prénom.
- RM32 : bouton « Me connecter » désactivé si un champ est vide.
- RM33 : bouton « Créer un compte » désactivé si un champ requis est vide, prénom trimé.
- RM10, RM11, RM20 : critères de validation signup, aucun critère au signin.
- RM9, RM13 : routage du `code` de l'`ApiError` vers l'emplacement du message (`EMAIL_ALREADY_EXISTS` sous l'email, le reste en global), texte = `ApiError.message`.

**Couverture partielle 🟠 (unitaire + smoke manuel)**
- RM30 : unitaire sur la décision d'affichage des erreurs ; smoke : soumettre un signup invalide, voir les messages sous les champs, corriger un champ et voir son message disparaître pendant la saisie.
- RM17 : unitaire sur bouton désactivé + texte aria selon le mode ; smoke : soumettre avec un réseau ralenti, voir le spinner et le bouton désactivé.
- RM3, RM4 : unitaire sur le choix du message selon l'origine ; smoke : signup réussi → toast « Bienvenue… », signin réussi → toast « Content de te revoir… ».
- RM24, RM25 : unitaire sur « pas d'origine → aucun toast » ; smoke : après le toast, recharger la page, puis faire « retour », puis rouvrir l'accueil dans un nouvel onglet avec la session active : aucun toast.

**Vérifié à la main (→ `smoke-test-writer`)**
- RM15 : lien « ViDev » ouvert dans un nouvel onglet.
- RM6 : « Créer un compte » mène à la page de signup.
- RM7 : « Se connecter » mène à la page de signin.
- RM16 : double-clic sur le bouton de soumission, une seule requête dans l'onglet Réseau.
- RM8, RM12 : signup et signin réussis, retour sur l'accueil connecté (session réellement maintenue).
- RM5 : déconnexion silencieuse, accueil en non connecté.
- RM31 : session expirée, accueil en non connecté sans message.

## Hors périmètre

- `INTERNAL_ERROR` (panne serveur, 5xx) : cité dans le contrat, absent du ticket KOM-07. Décision utilisateur : non inventorié.
- Contrainte technique 1 (ESLint, imports en `@/`) : pas une règle métier, vérifiée par `pnpm lint`.

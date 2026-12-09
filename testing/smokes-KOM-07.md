# Smokes : KOM-07 · Authentification · frontend

Source : https://app.notion.com/p/fa530b11ec3d82a69c5081b990717173
Inventaire : `testing/inventaire-KOM-07.md` (mêmes sections, même ordre). Format : `docs/testing-strategy.md`, « Format des smokes ».

> Ces scénarios sont écrits **avant** l'implémentation (test-first). Après le code, `e2e-test-writer` transcrit chaque scénario en un e2e Playwright dans `e2e/`.

## Conventions communes à tous les scénarios

- **Environnement** : backend lancé (`pnpm dev` dans `kommit-backend`, sur http://localhost:3000), front lancé (`pnpm dev` dans `kommit-frontend`, sur http://localhost:5173). Les chemins (`/`, `/signup`, `/signin`) sont relatifs au front.
- **Libellés** : repris de `src/data/` (`site.ts`, `home.ts`, `signup.ts`, `signin.ts`). Les champs du signup portent un astérisque dans leur libellé visible (« Prénom* », « Email* », « Mot de passe* ») ; ceux du signin n'en ont pas. Dans le header, « Se connecter » et « Créer un compte » sont des **liens** ; « Se déconnecter » est un **bouton**. Un libellé qui change dans le code fait échouer le scénario à l'étape qui le cite.
- **Compte de test** : « un email jamais utilisé » signifie une adresse neuve à chaque passage (par exemple `marc.<horodatage>@test.dev`), sinon le signup tombe sur `EMAIL_ALREADY_EXISTS`. « Le compte de test » désigne un compte déjà créé avec le prénom « Marc », l'email `marc.smoke@test.dev` et le mot de passe `motdepasse123`.
- **Session connectée** : obtenue par un signin du compte de test sur `/signin`, avant le scénario.

---

### 1. Page d'accueil

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM1 | 🟢 | Session `null` → accueil non connecté | aucun smoke, couvert en unitaire |
| RM2 | 🟢 | Titre connecté composé avec le prénom | aucun smoke, couvert en unitaire |
| RM15 | 🔴 | « ViDev » ouvre la chaîne YouTube dans un nouvel onglet | SM-1 |

### SM-1 : Lien « ViDev » du footer, ouverture dans un nouvel onglet (RM15)

> ✅ **Ce qu'on vérifie :**
> - un clic sur « ViDev » dans le footer ouvre https://www.youtube.com/@videv9858 dans un **nouvel onglet**, et l'onglet Kommit reste sur l'accueil ;
> - passe par un smoke parce que l'ouverture en nouvel onglet est un comportement du navigateur (`target="_blank"`), sans logique à nous.

Précondition : front lancé, page `/` ouverte, non connecté.

1. Cliquer sur le lien « ViDev » dans le footer.

Attendu : un nouvel onglet s'ouvre sur https://www.youtube.com/@videv9858 ; l'onglet d'origine est toujours sur `/`, avec l'accueil affiché.

- [ ] Vérifié

---

### 2. Navigation entre les pages

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM6 | 🔴 | « Créer un compte » mène à la page de signup | SM-2 |
| RM7 | 🔴 | « Se connecter » mène à la page de signin | SM-3 |

### SM-2 : « Créer un compte » mène au signup (RM6)

> ✅ **Ce qu'on vérifie :**
> - depuis l'accueil, le lien « Créer un compte » du header amène sur `/signup` ;
> - passe par un smoke parce que la navigation est faite par React Router dans le vrai navigateur, sans décision à nous à isoler.

Précondition : front lancé, page `/` ouverte, non connecté.

1. Cliquer sur le lien « Créer un compte » dans le header.

Attendu : l'URL devient `/signup`, le titre « Créer un compte » s'affiche au-dessus des champs « Prénom* », « Email* » et « Mot de passe* ».

- [ ] Vérifié

---

### SM-3 : « Se connecter » mène au signin (RM7)

> ✅ **Ce qu'on vérifie :**
> - depuis l'accueil, le lien « Se connecter » du header amène sur `/signin` ;
> - même raison que RM6 : navigation réelle par React Router.

Précondition : front lancé, page `/` ouverte, non connecté.

1. Cliquer sur le lien « Se connecter » dans le header.

Attendu : l'URL devient `/signin`, le titre « Se connecter » s'affiche au-dessus des champs « Email » et « Mot de passe ».

- [ ] Vérifié

---

### 3. Formulaire d'authentification

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM32 | 🟢 | Bouton « Me connecter » désactivé tant qu'un champ est vide | aucun smoke, couvert en unitaire |
| RM33 | 🟢 | Bouton « Créer un compte » désactivé tant qu'un champ requis est vide, prénom trimé | aucun smoke, couvert en unitaire |
| RM10, RM11, RM20 | 🟢 | Critères de validation signup, aucun critère au signin | aucun smoke, couvert en unitaire |
| RM30 | 🟠 | Erreurs de format affichées à la 1re soumission, puis mises à jour pendant la saisie | SM-4 (complément smoke) |
| RM17 | 🟠 | Requête en cours → bouton désactivé, spinner, texte aria | SM-5 (complément smoke) |
| RM16 | 🔴 | Double-clic → une seule requête | SM-6 |
| RM9, RM13 | 🟢 | Routage du `code` de l'`ApiError`, texte = `ApiError.message` | aucun smoke, couvert en unitaire |
| RM8, RM12 | 🔴 | Signup ou signin réussi → accueil connecté | SM-7 (signup), SM-8 (signin) |

### SM-4 : Signup, erreur de format affichée à la soumission puis effacée pendant la saisie (RM30, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - aucune erreur de format ne s'affiche avant la 1re soumission ; à la soumission, le message apparaît sous le champ fautif ; ensuite il disparaît dès que la saisie devient valide, sans re-soumettre ;
> - la décision « quelles erreurs montrer » est en unitaire ; le smoke vérifie la tranche réelle : l'affichage sous le champ et sa mise à jour au fil de la frappe (rendu React, état du formulaire), qui peut casser avec une logique correcte.

Précondition : front lancé, page `/signup` ouverte, non connecté.

1. Saisir « Marc » dans le champ « Prénom* ».
2. Saisir « marc@test.dev » dans le champ « Email* ».
3. Saisir « abc » dans le champ « Mot de passe* ».
4. Cliquer sur le bouton « Créer un compte ».
5. Compléter le champ « Mot de passe* » pour qu'il contienne « abcdefgh ».

Attendu :
- après l'étape 3 (avant toute soumission) : aucun message d'erreur sous les champs ;
- après l'étape 4 : le champ « Mot de passe* » passe en bordure rouge, le message « Le mot de passe doit contenir au moins 8 caractères. » s'affiche sous le champ, et on reste sur `/signup` (aucune navigation) ;
- après l'étape 5 : le message et la bordure rouge disparaissent pendant la saisie, sans cliquer de nouveau sur « Créer un compte ».

- [ ] Vérifié

---

### SM-5 : Signin en cours, bouton désactivé avec spinner (RM17, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - pendant l'appel de signin, le bouton est désactivé, son libellé « Me connecter » est remplacé par un spinner, et son nom accessible devient « Connexion en cours » (non visible à l'écran) ;
> - la décision d'état et le texte aria selon le mode sont en unitaire ; le smoke vérifie que l'état « en cours » est bien piloté par la vraie requête et que le rendu (spinner, texte non visible) suit.

Précondition : backend et front lancés, le compte de test existe, page `/signin` ouverte, non connecté, réseau ralenti dans les DevTools (onglet Réseau, profil « 3G lente ») pour que la requête dure assez longtemps pour être observée.

1. Saisir « marc.smoke@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : tant que la requête est en cours, le bouton est grisé et non cliquable, le texte « Me connecter » est remplacé par un spinner, aucun texte « Connexion en cours » n'est visible à l'écran mais l'inspecteur d'accessibilité donne au bouton le nom « Connexion en cours ». À la fin de la requête, on arrive sur l'accueil connecté.

Le même comportement côté signup (nom accessible « Création du compte en cours ») n'a pas de scénario dédié : le mode est couvert en unitaire.

- [ ] Vérifié

---

### SM-6 : Double-clic sur « Me connecter », une seule requête (RM16)

> ✅ **Ce qu'on vérifie :**
> - un double-clic sur le bouton de soumission n'envoie qu'**une** requête au backend ;
> - passe par un smoke parce que c'est le navigateur qui doit bloquer le 2e clic une fois le bouton désactivé (RM17) : si le 2e clic arrive avant le re-rendu, la règle échoue alors que la décision d'état est correcte.

Précondition : backend et front lancés, le compte de test existe, page `/signin` ouverte, non connecté, onglet Réseau des DevTools ouvert, filtré sur `sign-in`.

1. Saisir « marc.smoke@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Double-cliquer sur le bouton « Me connecter ».

Attendu : l'onglet Réseau montre une seule requête `POST /api/auth/sign-in/email`, et on arrive sur l'accueil connecté.

- [ ] Vérifié

---

### SM-7 : Signup réussi, retour sur l'accueil connecté (RM8)

> ✅ **Ce qu'on vérifie :**
> - après un signup valide, l'utilisateur est ramené sur `/`, connecté, et la session tient au rechargement ;
> - passe par un smoke parce que le compte est réellement créé et la session réellement posée par l'API, avec un cookie cross-origin que le navigateur doit joindre (`credentials: 'include'`, contrainte technique 3). Un mock simulerait exactement ce qu'on veut vérifier.

Précondition : backend et front lancés, page `/signup` ouverte, non connecté.

1. Saisir « Marc » dans le champ « Prénom* ».
2. Saisir un email jamais utilisé dans le champ « Email* ».
3. Saisir « motdepasse123 » dans le champ « Mot de passe* ».
4. Cliquer sur le bouton « Créer un compte ».
5. Recharger la page.

Attendu : après l'étape 4, l'URL devient `/`, le header affiche le bouton « Se déconnecter » (plus de liens « Se connecter » ni « Créer un compte »), et le titre « Qu'as-tu fait de beau aujourd'hui, Marc ? » s'affiche. Après l'étape 5, l'accueil est toujours en version connectée : c'est ce qui prouve que le cookie de session est bien joint à la requête suivante.

- [ ] Vérifié

---

### SM-8 : Signin réussi, retour sur l'accueil connecté (RM12)

> ✅ **Ce qu'on vérifie :**
> - après un signin avec des identifiants valides, l'utilisateur est ramené sur `/`, connecté, et la session tient au rechargement ;
> - même raison que RM8 : vraie session posée par l'API et cookie cross-origin joint par le navigateur.

Précondition : backend et front lancés, le compte de test existe, page `/signin` ouverte, non connecté.

1. Saisir « marc.smoke@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».
4. Recharger la page.

Attendu : après l'étape 3, l'URL devient `/`, le header affiche le bouton « Se déconnecter », et le titre « Qu'as-tu fait de beau aujourd'hui, Marc ? » s'affiche. Après l'étape 4, l'accueil est toujours en version connectée.

- [ ] Vérifié

---

### 4. Le toast d'arrivée

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM3, RM4 | 🟠 | Toast « Bienvenue… » après signup, « Content de te revoir… » après signin | SM-9 (signup), SM-10 (signin) (complément smoke) |
| RM24, RM25 | 🟠 | Pas de toast après rechargement, après « retour », ni à l'ouverture directe de l'accueil | SM-11, SM-12, SM-13 (complément smoke) |

### SM-9 : Toast d'arrivée après signup (RM3, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - en arrivant sur l'accueil après une création de compte, un toast affiche « Bienvenue {prénom}, ton compte est créé. » ;
> - le choix du message est en unitaire ; le smoke vérifie la tranche réelle : l'origine « signup » transportée de la page de formulaire jusqu'à l'accueil (contrainte technique 2) et l'affichage du toast par Sonner.

Précondition : backend et front lancés, page `/signup` ouverte, non connecté.

1. Saisir « Marc » dans le champ « Prénom* ».
2. Saisir un email jamais utilisé dans le champ « Email* ».
3. Saisir « motdepasse123 » dans le champ « Mot de passe* ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : sur `/`, un toast apparaît en haut à droite avec le texte « Bienvenue Marc, ton compte est créé. » et une croix pour le fermer.

- [ ] Vérifié

---

### SM-10 : Toast d'arrivée après signin (RM4, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - en arrivant sur l'accueil après une connexion, un toast affiche « Content de te revoir, {prénom}. » ;
> - même découpage que RM3 : l'origine « signin » doit réellement arriver jusqu'à l'accueil.

Précondition : backend et front lancés, le compte de test existe, page `/signin` ouverte, non connecté.

1. Saisir « marc.smoke@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : sur `/`, un toast apparaît en haut à droite avec le texte « Content de te revoir, Marc. » et une croix pour le fermer.

- [ ] Vérifié

---

### SM-11 : Pas de toast après rechargement (RM24, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - une fois le toast d'arrivée affiché, recharger l'accueil ne le fait pas réapparaître ;
> - « pas d'origine → aucun toast » est en unitaire ; le risque porte sur l'effacement réel de l'origine après usage (contrainte technique 2) : une origine rangée dans l'état de l'historique, par exemple, survit au rechargement alors que la logique est correcte.

Précondition : SM-10 vient d'être joué, on est sur `/`, connecté, le toast « Content de te revoir, Marc. » s'est affiché.

1. Recharger la page.

Attendu : l'accueil s'affiche en version connectée (bouton « Se déconnecter », titre « Qu'as-tu fait de beau aujourd'hui, Marc ? ») et **aucun** toast n'apparaît.

- [ ] Vérifié

---

### SM-12 : Pas de toast après « retour » puis « avancer » dans l'historique (RM24, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - revenir sur l'accueil par l'historique du navigateur ne rejoue pas le toast ;
> - même raison que SM-11 : c'est l'historique réel du navigateur qui peut conserver l'origine.

Précondition : SM-10 vient d'être joué, on est sur `/`, connecté, le toast « Content de te revoir, Marc. » s'est affiché.

1. Cliquer sur le bouton « Précédent » du navigateur.
2. Cliquer sur le bouton « Suivant » du navigateur.

Attendu : à l'étape 1, l'URL repasse par `/signin` puis revient aussitôt sur `/`, car un utilisateur connecté est renvoyé vers l'accueil. Après chaque étape, l'accueil s'affiche en version connectée et **aucun** toast n'apparaît.

- [ ] Vérifié

---

### SM-13 : Pas de toast à l'ouverture directe de l'accueil avec une session persistée (RM25, complément smoke)

> ✅ **Ce qu'on vérifie :**
> - un utilisateur déjà connecté qui ouvre directement l'accueil voit la page personnalisée, sans toast ;
> - le cas réel : une vraie session persistée par cookie, sans aucune origine transportée.

Précondition : backend et front lancés, connecté avec le compte de test (session active dans le navigateur).

1. Ouvrir `/` dans un nouvel onglet.

Attendu : l'accueil s'affiche en version connectée (bouton « Se déconnecter », titre « Qu'as-tu fait de beau aujourd'hui, Marc ? ») et **aucun** toast n'apparaît.

- [ ] Vérifié

---

### 5. Sign out et fin de session

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM5 | 🔴 | Déconnexion silencieuse → accueil non connecté | SM-14 |
| RM31 | 🔴 | Session expirée → accueil non connecté, sans message | SM-15 |

### SM-14 : Déconnexion silencieuse (RM5)

> ✅ **Ce qu'on vérifie :**
> - un clic sur « Se déconnecter » ferme la session et repasse l'accueil en non connecté, sans modale de confirmation ni toast ; la session reste fermée au rechargement ;
> - passe par un smoke parce que la fermeture de session est faite par l'API avec le cookie cross-origin (contrainte technique 3) ; le passage en non connecté (RM1) est déjà en unitaire, ici on vérifie le branchement réel.

Précondition : backend et front lancés, connecté avec le compte de test, page `/` ouverte.

1. Cliquer sur le bouton « Se déconnecter » dans le header.
2. Recharger la page.

Attendu : après l'étape 1, sans modale ni toast, le header affiche les liens « Se connecter » et « Créer un compte », et le titre « Prêt(e) pour ton daily standup ? » s'affiche. Après l'étape 2, l'accueil est toujours en version non connectée : la session a bien été fermée côté serveur.

- [ ] Vérifié

---

### SM-15 : Session expirée, accueil non connecté sans message (RM31)

> ✅ **Ce qu'on vérifie :**
> - quand la session n'est plus valide, au chargement suivant l'accueil s'affiche en non connecté, sans aucun message ;
> - passe par un smoke parce que l'expiration est décidée par le backend (Better Auth) et le cookie ; la réaction à une `Session` `null` est en unitaire (RM1), ici on vérifie la vraie réponse de l'API.

Précondition : backend et front lancés, connecté avec le compte de test, page `/` ouverte. L'expiration est simulée en supprimant le cookie de session : DevTools, onglet Application, Cookies de `http://localhost:3000`.

1. Supprimer le cookie de session Better Auth (`better-auth.session_token`) dans les DevTools.
2. Recharger la page.

Attendu : l'accueil s'affiche en version non connectée (liens « Se connecter » et « Créer un compte » dans le header, titre « Prêt(e) pour ton daily standup ? »), sans toast, sans modale, sans message d'erreur.

- [ ] Vérifié

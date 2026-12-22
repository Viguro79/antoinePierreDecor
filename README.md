# Antoine Pierre Décor — site vitrine

Site vitrine français, léger et sans outil technique à installer pour la personne qui met à jour les contenus. Le site est publié sur GitHub Pages. Les textes et les images se modifient depuis Sveltia CMS à l’adresse `/admin/`.

## Première installation (à faire une seule fois)

1. Créez un compte gratuit sur [GitHub.com](https://github.com/) (ou utilisez votre compte existant).
2. Créez un dépôt nommé **blogPro**. Pour simplifier l’adresse du site, le dépôt doit être public.
3. Ajoutez les fichiers de ce dossier dans le dépôt et enregistrez-les sur la branche `main`.
4. Dans le fichier `admin/config.yml`, remplacez les valeurs `VOTRE-NOM-GITHUB` et `VOTRE-DEPOT` par votre identifiant GitHub et le nom du dépôt. Par exemple, si votre identifiant est `pierredupont` et le dépôt `blogPro`, écrivez `pierredupont/blogPro` pour `repo` et `pierredupont` dans les adresses.
5. Dans GitHub, ouvrez **Settings → Pages**. Sous **Build and deployment**, choisissez **GitHub Actions** comme source.
6. Ouvrez l’onglet **Actions** du dépôt : le workflow « Publier le site sur GitHub Pages » se lance après l’enregistrement. Attendez qu’il affiche une coche verte.
7. Votre site est accessible à `https://VOTRE-NOM-GITHUB.github.io/blogPro/`.

> **Connexion à l’administration :** GitHub Pages héberge le site, mais ne fournit pas le service de connexion de Sveltia. Pour protéger votre compte, cette configuration n’inclut aucun jeton secret. L’administration pourra se connecter en suivant la configuration officielle de [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) (gratuit avec Cloudflare Workers) ou de [Sveltia CMS Additions](https://sveltiacms.app/docs/additions). Il faudra ensuite ajouter l’adresse de votre service dans `base_url` sous `backend` dans `admin/config.yml`. La création initiale demande quelques étapes techniques ; après cela, l’édition courante des textes et photos se fait dans l’interface Sveltia.

## Modifier le site (une fois la connexion activée)

1. Ouvrez `https://VOTRE-NOM-GITHUB.github.io/blogPro/admin/`.
2. Connectez-vous avec GitHub et autorisez Sveltia CMS via l’authentificateur configuré.
3. Ouvrez **Contenus du site → Ma page d’accueil** pour modifier les textes, le nom affiché en grand dans le hero, sa signature, le logo et les informations du secteur d’intervention dans **Qui je suis**. Les deux champs photo du comparatif **Construction neuve** permettent de choisir séparément ses images avant et après.
4. Pour les photos de chantiers, ouvrez **Galerie des réalisations → Photos de réalisations**. Ajoutez les avant/après par paire dans **Avant / après**, et les photos seules dans **Réalisations intérieures** ou **Réalisations extérieures**. La première paire avant/après sert aussi de slider dans le bandeau d’accueil. Vous pouvez donner un nom à chaque réalisation et renseigner les textes alternatifs.
5. Cliquez sur **Enregistrer** puis **Publier** dans chaque écran modifié.
6. GitHub met le site à jour automatiquement en une ou deux minutes. Vous pouvez suivre l’avancement dans l’onglet **Actions** ; aucune connaissance du code n’est nécessaire pour ces modifications quotidiennes.

Le logo de Antoine Pierre Décor est fourni à la racine dans `logo.jpg` et affiché dans l’en-tête. Pour le remplacer, importez le nouveau logo dans Sveltia et sélectionnez-le dans **Logo**. Les images du site sont conservées dans `images/uploads`; les photos de galerie sont rangées automatiquement dans `images/avant_apres`, `images/interieur` ou `images/exterieur` selon le champ choisi.

## Formulaire de contact

Le formulaire envoie les demandes à Web3Forms sans rediriger le visiteur ; un message de succès ou d’erreur apparaît sur la page. L’objet envoyé inclut le nom saisi. La clé Web3Forms est configurée dans le formulaire de `index.html` et peut être renouvelée depuis le tableau de bord Web3Forms. Le champ **Adresse e-mail** contrôle uniquement l’affichage du lien e-mail direct ; l’envoi du formulaire est indépendant.

## Nom de domaine

Quand vous aurez acheté votre nom de domaine, configurez-le dans **Settings → Pages → Custom domain** et suivez les consignes DNS affichées par GitHub. Activez ensuite **Enforce HTTPS**. Si le domaine est configuré, mettez à jour `site_url`, `display_url` et le réglage d’authentification dans `admin/config.yml` avec les nouvelles adresses.

## Avant la publication

Remplacez les photos de secours dans **Contenus du site**. Ajoutez les photos de chantiers dans **Galerie des réalisations** ; chaque avant/après doit avoir ses deux photos. Les trois sections de réalisation peuvent être filtrées depuis le menu et les boutons de la galerie. Vérifiez l’adresse e-mail, le téléphone, la zone d’intervention et tous les textes éditables dans Sveltia avant la publication.

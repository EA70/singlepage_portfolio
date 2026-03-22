# mon-app

Ce dépôt contient une petite application web qui sert de page d’accueil personnelle : une photo, un titre, une phrase sur le métier et les outils utilisés, puis un bandeau en bas avec des liens vers GitHub, LinkedIn et l’e-mail, ainsi qu’un bouton pour partager la page (menu natif sur mobile quand c’est possible, sinon copie du lien dans le presse-papiers).

L’interface est volontairement simple : une seule colonne, un fond blanc cassé, quelques formes circulaires discrètes en arrière-plan aux tons bleu marine pour rappeler une tenue sobre. Le tout est pensé pour rester lisible sur téléphone sans faire défiler la page dans la hauteur de l’écran.

Le projet est bâti avec React et TypeScript, empaqueté par Vite, et stylé avec Tailwind CSS. Pour travailler en local, installe les dépendances avec `npm install`, puis lance `npm run dev` pour ouvrir le site dans le navigateur. La commande `npm run build` produit la version optimisée dans le dossier `dist`, et `npm run preview` permet de la tester avant déploiement. Un correcteur de style est disponible via `npm run lint`.

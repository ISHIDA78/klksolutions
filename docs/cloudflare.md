# KLK Solutions sur Cloudflare

L’ancienne publication Vercel `dpl_D3XcwPejsE9UfGksHph29PudpVPG` utilisait le dépôt `ISHIDA78/klksolutions`. Le dernier commit de cette production est `f9c7a27`. Next.js 16.1.6 génère l’export statique du site, y compris ses pages profondes, ses images et son formulaire. L’action Formspree configurée sur la production d’origine est conservée. La recette enregistre les soumissions dans un dispositif séparé.

La nouvelle URL de production est [klksolutions.wispy-field-d239.workers.dev](https://klksolutions.wispy-field-d239.workers.dev). L’ancienne URL fournie par Vercel appartenait à ce fournisseur. Il n’existe aucun domaine personnalisé à déplacer pour ce projet.

L’accueil, la protection solaire, la page contact, le blocage du formulaire vide et la réponse 404 pour une route inconnue ont été contrôlés. Le formulaire cible le bon fournisseur par POST et son endpoint répond 200. Les contrôles de production n’envoient aucune demande de devis réelle. Le site sert les pages via Workers Static Assets. Les ressources statiques n’entraînent pas de facturation CPU Worker. Le coût du fournisseur Formspree est non mesuré.

La version Cloudflare qualifiée avant mise en place du CI est `589e9032-27f2-432f-a681-d9e921850278`. Les archives et preuves privées se trouvent dans `~/.local/state/cloudflare-portfolio-recette/klk-production.json` et `klk-production/archive-vercel-avant-sortie.json`. Le projet Vercel ne comportait aucun cron. Son dépôt GitHub a été déconnecté après validation de l’URL Cloudflare. L’archive du projet reste disponible.

Après un push sur `main`, GitHub Actions exécute `npm ci`, `npm run cf:build:production`, puis `npm run cf:deploy:production`. L’environnement GitHub `production` fournit la variable `CLOUDFLARE_ACCOUNT_ID` et le secret `CLOUDFLARE_API_TOKEN`. Pour rétablir la version qualifiée, contrôler `npx wrangler deployments list -c wrangler.production.jsonc`, puis exécuter `npx wrangler rollback 589e9032-27f2-432f-a681-d9e921850278 -c wrangler.production.jsonc` et revérifier les pages et l’action du formulaire.

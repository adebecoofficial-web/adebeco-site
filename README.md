# ADEBECO — site public + admin
1. Supabase : créer un projet, exécuter `supabase/schema.sql` (SQL Editor), désactiver les inscriptions publiques (Auth > Sign In / Providers > Email), créer les comptes admin à la main (Auth > Users).
2. Copier l'URL et la clé « anon » dans `public/config.js` ET `admin/config.js`.
3. Netlify : deux sites depuis le même dépôt GitHub, commande `npm run build` :
   - site public : dossier publié `public`
   - site admin : dossier publié `admin`
4. Ouvrir l'admin, se connecter, cliquer « Importer les articles d'origine ».
En local : `npm install && npm run build`, puis ouvrir `public/index.html`.

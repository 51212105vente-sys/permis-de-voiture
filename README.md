# Permis de conduire pour tous

Site web React + Node.js pour l'accompagnement administratif permis de conduire.

## Structure

- `client/` — Application React (Vite)
- `server/` — API Node.js (Express)
- `server/data/demandes.json` — Stockage des demandes clients

## Installation

```bash
npm run install:all
```

## Lancement en développement

```bash
npm run dev
```

- Site : http://localhost:5173
- API : http://localhost:3001
- Admin : http://localhost:5173/admin

## Production

```bash
npm run build
npm start
```

Le serveur sert le build React sur http://localhost:3001

## Espace administrateur

- URL : `/admin`
- Mot de passe par défaut : `admin2026`
- Variable d'environnement : `ADMIN_PASSWORD`

## Fonctionnalités

- Page d'accueil avec choix pays (🇩🇪 🇳🇱 🇳🇴) et langues (🇫🇷 🇮🇹)
- Traduction automatique selon le pays/langue sélectionné
- Formulaire de demande avec pays pré-rempli
- Message de confirmation après envoi
- Espace admin pour consulter les demandes

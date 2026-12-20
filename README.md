# Exercices NoSQL — marketplace

Exercices du support de cours « Bases de données NoSQL » (PostgreSQL, MongoDB, Valkey).

## Lancer le projet

```bash
docker compose up
```

Réinitialiser les bases (rejoue les scripts de `database/`) :

```bash
docker compose down -v
docker compose up
```

## Lancer un exercice

Les bases doivent tourner :

```bash
docker compose up -d postgres mongo valkey
docker compose run --rm app npx tsx src/exercises/<fichier>.ts
```

## Exercices

| # | Thème | Fichier |
|---|-------|---------|
| 1 | MongoDB : rechercher dans un document | `01-mongo-rechercher.ts` |
| 2 | MongoDB : attention aux tableaux (`$elemMatch`) | `02-mongo-tableaux.ts` |
| 3 | MongoDB : modifier un document imbriqué | `03-mongo-imbrique.ts` |
| 4 | MongoDB : créer et utiliser un index (`explain`) | `04-mongo-index.ts` |
| 5 | Agrégation : filtrer et projeter | `05-agregation-filtrer-projeter.ts` |
| 6 | Agrégation : chiffre d'affaires par catégorie | `06-agregation-ca-categorie.ts` |
| 7 | Agrégation : top produits vendus | `07-agregation-top-produits.ts` |
| 8 | Valkey : choisir une structure | `08-valkey-structures.ts` |
| 9 | Valkey : notification simple (Pub/Sub) | `09-valkey-pubsub.ts` |
| 10 | Valkey : écrire et lire un Stream | `10-valkey-stream.ts` |

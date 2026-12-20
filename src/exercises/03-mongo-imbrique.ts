// Exercice 3 : modifier un document imbriqué
// On veut uniquement passer stock.quantity à 8, en conservant reserved et warehouse.
import { MongoClient } from "mongodb";

type ProductDocument = {
  _id: string;
  stock: { quantity: number; reserved?: number; warehouse?: string };
};

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const collection = client.db("marketplace").collection<ProductDocument>("products");

const initialStock = { quantity: 12, reserved: 3, warehouse: "PAR" };

// On part toujours de l'état décrit dans l'énoncé.
await collection.updateOne({ _id: "product-1" }, { $set: { stock: initialStock } });

// 1. Requête proposée par le développeur
await collection.updateOne(
  { _id: "product-1" },
  {
    $set: {
      stock: {
        quantity: 8,
      },
    },
  },
);

// Réponse : $set remplace la valeur entière du champ "stock".
// Le document obtenu est { _id: "product-1", stock: { quantity: 8 }, ... } :
// reserved et warehouse sont perdus.
console.log("Requête du développeur :");
console.dir(await collection.findOne({ _id: "product-1" }, { projection: { stock: 1 } }), { depth: null });

// On remet l'état initial pour tester la correction.
await collection.updateOne({ _id: "product-1" }, { $set: { stock: initialStock } });

// 2. Requête corrigée : la notation par point cible uniquement le sous-champ.
await collection.updateOne(
  { _id: "product-1" },
  {
    $set: {
      "stock.quantity": 8,
    },
  },
);

// Document obtenu : { _id: "product-1", stock: { quantity: 8, reserved: 3, warehouse: "PAR" } }
console.log("Requête corrigée :");
console.dir(await collection.findOne({ _id: "product-1" }, { projection: { stock: 1 } }), { depth: null });

// On restaure le jeu de données pour les exercices suivants.
await collection.updateOne({ _id: "product-1" }, { $set: { stock: initialStock } });

await client.close();

// Agrégation - Exercice 2 : chiffre d'affaires par catégorie
// Calculer le chiffre d'affaires par catégorie pour les commandes "paid".
// Résultat : { _id: "computers", revenue: 1499 }
import { MongoClient } from "mongodb";

type CommandDocument = {
  _id: string;
  status: "pending" | "paid" | "cancelled";
  lines: { productId: string; categoryId: string; quantity: number; unitPrice: number }[];
};

type Result = {
  _id: string;
  revenue: number;
};

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const commands = client.db("marketplace").collection<CommandDocument>("commands");

const result = await commands
  .aggregate<Result>([
    // On filtre avant d'éclater les lignes : moins de documents dans le pipeline.
    { $match: { status: "paid" } },
    // Un document par ligne de commande.
    { $unwind: "$lines" },
    // Montant de chaque ligne : quantity * unitPrice.
    {
      $project: {
        categoryId: "$lines.categoryId",
        lineTotal: { $multiply: ["$lines.quantity", "$lines.unitPrice"] },
      },
    },
    // Somme des montants par catégorie.
    {
      $group: {
        _id: "$categoryId",
        revenue: { $sum: "$lineTotal" },
      },
    },
    { $sort: { revenue: -1 } },
  ])
  .toArray();

console.log(result);

await client.close();

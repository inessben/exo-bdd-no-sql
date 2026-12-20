// Agrégation - Exercice 3 : top produits vendus
// À partir des commandes "paid", trouver les 5 produits les plus vendus.
// Résultat : { _id: "product-1", totalQuantity: 42 }
import { MongoClient } from "mongodb";

type CommandDocument = {
  _id: string;
  status: "pending" | "paid" | "cancelled";
  lines: { productId: string; categoryId: string; quantity: number; unitPrice: number }[];
};

type Result = {
  _id: string;
  totalQuantity: number;
};

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const commands = client.db("marketplace").collection<CommandDocument>("commands");

const result = await commands
  .aggregate<Result>([
    { $match: { status: "paid" } },
    // Éclater les lignes de commande
    { $unwind: "$lines" },
    // Regrouper par produit
    {
      $group: {
        _id: "$lines.productId",
        totalQuantity: { $sum: "$lines.quantity" },
      },
    },
    // Trier du plus vendu au moins vendu (_id départage les égalités)
    { $sort: { totalQuantity: -1, _id: 1 } },
    // Limiter à 5 résultats
    { $limit: 5 },
  ])
  .toArray();

console.log(result);

await client.close();

// Agrégation - Exercice 1 : filtrer et projeter
// Commandes avec le statut "paid", créées depuis le 2026-09-01.
// Résultat : { commandId: string; customerId: string; linesCount: number }
import { MongoClient } from "mongodb";

type CommandDocument = {
  _id: string;
  status: "pending" | "paid" | "cancelled";
  createdAt: Date;
  customer: { id: string; name: string; country: string };
  lines: { productId: string; categoryId: string; quantity: number; unitPrice: number }[];
};

type Result = {
  commandId: string;
  customerId: string;
  linesCount: number;
};

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const commands = client.db("marketplace").collection<CommandDocument>("commands");

const result = await commands
  .aggregate<Result>([
    {
      $match: {
        status: "paid",
        createdAt: { $gte: new Date("2026-09-01") },
      },
    },
    {
      $project: {
        _id: 0,
        commandId: "$_id",
        customerId: "$customer.id",
        linesCount: { $size: "$lines" },
      },
    },
  ])
  .toArray();

console.log(result);

await client.close();

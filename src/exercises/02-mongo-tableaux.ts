// Exercice 2 : attention aux tableaux
// Les produits possédant une variante coûtant moins de 1600 € ET ayant du stock disponible.
import { MongoClient } from "mongodb";

type ProductDocument = {
  _id: string;
  name: string;
  variants: { color: string; price: number; stock: number }[];
};

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const products = client.db("marketplace").collection<ProductDocument>("products");

// Piège : chaque condition peut être satisfaite par une variante différente.
// product-1 remonte : la variante black coûte 1499 € (mais stock 0)
// et la variante silver a du stock (mais coûte 1899 €).
const wrong = await products
  .find(
    {
      "variants.price": { $lt: 1600 },
      "variants.stock": { $gt: 0 },
    },
    { projection: { name: 1, variants: 1 } },
  )
  .toArray();

console.log("Sans $elemMatch (faux) :");
console.dir(wrong, { depth: null });

// Correction : $elemMatch impose que les deux conditions
// soient vraies sur le MÊME élément du tableau.
const result = await products
  .find(
    {
      variants: {
        $elemMatch: {
          price: { $lt: 1600 },
          stock: { $gt: 0 },
        },
      },
    },
    { projection: { name: 1, variants: 1 } },
  )
  .toArray();

console.log("Avec $elemMatch (correct) :");
console.dir(result, { depth: null });

await client.close();

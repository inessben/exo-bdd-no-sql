// Exercice 1 : rechercher dans un document
// Les produits de la catégorie "accessories" ayant au moins 20 unités en stock.
import { MongoClient } from "mongodb";

type ProductDocument = {
  _id: string;
  name: string;
  price: number;
  categories: { id: string; name: string }[];
  stock: { quantity: number };
};

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const products = client.db("marketplace").collection<ProductDocument>("products");

const result = await products
  .find({
    // notation par point : MongoDB parcourt le tableau categories
    "categories.id": "accessories",
    // notation par point sur l'objet imbriqué stock
    "stock.quantity": { $gte: 20 },
  })
  .toArray();

console.dir(result, { depth: null });

await client.close();

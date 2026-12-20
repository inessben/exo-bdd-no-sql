import postgres from "postgres";
import { MongoClient } from "mongodb";
import { GlideClient } from "@valkey/valkey-glide";

// PostgreSQL
const sql = postgres(process.env.POSTGRES_URL!);

const [product] = await sql`
  SELECT *
  FROM products
  LIMIT 1
`;

console.log("PostgreSQL :", product);

await sql.end();

// MongoDB
const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const mongoProduct = await client
  .db("marketplace")
  .collection("products")
  .findOne();

console.log("MongoDB :", mongoProduct);

await client.close();

// Valkey
const valkey = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST!, port: 6379 }],
});

await valkey.hset("product:1", {
  id: "product-1",
  name: "Laptop Pro 14",
  price: "1499",
  stock: "12",
});

console.log("Valkey :", await valkey.hgetall("product:1"));

valkey.close();

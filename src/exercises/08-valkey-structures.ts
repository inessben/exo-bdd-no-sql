// Valkey - Exercice : choisir une structure
//
// | # | Besoin                                       | Structure        | Pourquoi                                                    |
// |---|----------------------------------------------|------------------|-------------------------------------------------------------|
// | 1 | Nombre de vues d'un produit                  | String           | compteur numérique, INCR est atomique                       |
// | 2 | Champs d'une session utilisateur             | Hash             | plusieurs champs sous une clé, lus/modifiés un par un, TTL  |
// | 3 | 20 derniers produits consultés               | List             | l'ordre d'insertion compte, LPUSH + LTRIM garde les 20      |
// | 4 | Savoir si un utilisateur est connecté        | Set              | appartenance sans doublon, SISMEMBER                        |
// | 5 | Classer les produits les plus consultés      | Sorted Set       | le score sert au classement, ZINCRBY                        |
// | 6 | Mettre en cache une fiche produit complète   | String (JSON)    | lue en entier d'un coup, avec une expiration                |
//
// Le script ci-dessous met en œuvre chaque choix.
import { GlideClient, TimeUnit } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST!, port: 6379 }],
});

// On repart d'un état propre.
await valkey.del([
  "counter:product:1:views",
  "session:abc",
  "recent:products:user:1",
  "online:users",
  "leaderboard:products:views",
  "cache:product:1",
]);

// 1. String : compteur de vues
await valkey.incr("counter:product:1:views");
await valkey.incr("counter:product:1:views");
console.log("1. Vues product:1 :", await valkey.get("counter:product:1:views"));

// 2. Hash : session utilisateur (expire après 30 minutes)
await valkey.hset("session:abc", {
  userId: "user:1",
  role: "customer",
  cartId: "cart:customer:1",
});
await valkey.expire("session:abc", 1800);
console.log("2. Session :", await valkey.hgetall("session:abc"), "TTL :", await valkey.ttl("session:abc"));

// 3. List : 20 derniers produits consultés (le plus récent en tête)
for (let i = 1; i <= 25; i++) {
  await valkey.lpush("recent:products:user:1", [`product:${i}`]);
  await valkey.ltrim("recent:products:user:1", 0, 19);
}
const recent = await valkey.lrange("recent:products:user:1", 0, -1);
console.log("3. Derniers consultés :", recent.length, "éléments, de", recent[0], "à", recent.at(-1));

// 4. Set : utilisateurs connectés
await valkey.sadd("online:users", ["user:1", "user:2", "user:1"]);
console.log("4. user:1 connecté ?", await valkey.sismember("online:users", "user:1"));
console.log("   user:3 connecté ?", await valkey.sismember("online:users", "user:3"));

// 5. Sorted Set : classement des produits les plus consultés
await valkey.zincrby("leaderboard:products:views", 3, "product:1");
await valkey.zincrby("leaderboard:products:views", 10, "product:2");
await valkey.zincrby("leaderboard:products:views", 5, "product:3");
console.log(
  "5. Classement :",
  await valkey.zrangeWithScores("leaderboard:products:views", { start: 0, end: 9 }, { reverse: true }),
);

// 6. String JSON : cache d'une fiche produit complète (expire après 60 secondes)
await valkey.set(
  "cache:product:1",
  JSON.stringify({
    _id: "product-1",
    name: "Laptop Pro 14",
    price: 1499,
    categories: [{ id: "computers", name: "Ordinateurs" }],
  }),
  { expiry: { type: TimeUnit.Seconds, count: 60 } },
);
const cached = await valkey.get("cache:product:1");
console.log("6. Cache produit :", JSON.parse(String(cached)), "TTL :", await valkey.ttl("cache:product:1"));

valkey.close();

// Valkey - Exercice : écrire et lire un Stream
// 1. ajouter deux événements dans stream:events
// 2. chaque événement contient type et productId
// 3. lire le stream depuis 0-0
// 4. afficher le résultat brut
import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST!, port: 6379 }],
});

// On repart d'un stream vide pour obtenir exactement deux événements.
await valkey.del(["stream:events"]);

// 1 et 2. Deux événements avec type et productId
const firstId = await valkey.xadd("stream:events", [
  ["type", "product.updated"],
  ["productId", "product:1"],
]);

const secondId = await valkey.xadd("stream:events", [
  ["type", "product.updated"],
  ["productId", "product:2"],
]);

console.log("Ids créés :", firstId, secondId);

// 3. Lecture depuis le début du stream
const result = await valkey.xread({
  "stream:events": "0-0",
});

// 4. Résultat brut
console.dir(result, { depth: null });

valkey.close();

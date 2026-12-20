// Exercice : créer et utiliser un index
// 1. Créer un index sur le champ utilisé par le filtre.
// 2. Relancer la recherche.
// 3. Vérifier avec explain() que MongoDB utilise un index.
import { MongoClient, type Document } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();

const products = client.db("marketplace").collection("products");
const filter = { "categories.id": "accessories" };

// Récupère les étapes du plan gagnant (ex: FETCH -> IXSCAN).
function stages(plan: Document | undefined): string[] {
  if (!plan) return [];
  return [plan.stage, ...stages(plan.inputStage)];
}

function summary(explain: Document) {
  return {
    stages: stages(explain.queryPlanner.winningPlan.queryPlan ?? explain.queryPlanner.winningPlan),
    nReturned: explain.executionStats.nReturned,
    totalKeysExamined: explain.executionStats.totalKeysExamined,
    totalDocsExamined: explain.executionStats.totalDocsExamined,
  };
}

// Point de départ : on supprime l'index s'il existe déjà, pour observer le plan sans index.
if (await products.indexExists("categories.id_1")) {
  await products.dropIndex("categories.id_1");
}

const before = await products.find(filter).explain("executionStats");
console.log("Sans index :", summary(before));

// 1. Création de l'index sur le champ filtré
const indexName = await products.createIndex({ "categories.id": 1 });
console.log("Index créé :", indexName);

// 2. Relancer la recherche
const result = await products.find(filter).toArray();
console.log("Produits trouvés :", result.map((product) => product._id));

// 3. Vérifier le plan d'exécution
const after = await products.find(filter).explain("executionStats");
console.log("Avec index :", summary(after));

await client.close();

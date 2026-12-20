// Valkey - Exercice : notification simple
// 1. créer un subscriber
// 2. s'abonner au canal notifications
// 3. afficher chaque message reçu
// 4. créer un publisher
// 5. publier le message hello
// Résultat attendu : notifications / hello
import { GlideClient, type PubSubMsg } from "@valkey/valkey-glide";

// Permet d'attendre la réception du message avant de fermer les clients.
let onReceived: () => void;
const received = new Promise<void>((resolve) => {
  onReceived = resolve;
});

// 3. Callback appelé pour chaque message reçu
const callback = (message: PubSubMsg, _context: unknown) => {
  console.log(String(message.channel));
  console.log(String(message.message));
  onReceived();
};

// 1. Subscriber
const subscriber = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST!, port: 6379 }],
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback,
    context: null,
  },
});

// 2. Abonnement au canal notifications (attente max 5 secondes)
await subscriber.subscribe(new Set(["notifications"]), 5000);

// 4. Publisher : un client classique
const publisher = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST!, port: 6379 }],
});

// 5. Publication de "hello" dans le canal notifications
const receivers = await publisher.publish("hello", "notifications");
console.log("Souscriptions ayant reçu le message :", receivers);

await received;

publisher.close();
subscriber.close();

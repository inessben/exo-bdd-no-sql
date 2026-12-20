db.products.insertMany([
  {
    _id: "product-1",
    name: "Laptop Pro 14",
    description: "Ordinateur portable performant",
    price: 1499,
    categories: [{ id: "computers", name: "Ordinateurs" }],
    stock: { quantity: 12, reserved: 3, warehouse: "PAR" },
    variants: [
      { color: "black", price: 1499, stock: 0 },
      { color: "silver", price: 1899, stock: 12 },
    ],
  },
  {
    _id: "product-2",
    name: "Clavier mécanique",
    description: "Clavier RGB switch brown",
    price: 129,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 50, reserved: 5, warehouse: "LYS" },
    variants: [
      { color: "black", price: 129, stock: 30 },
      { color: "white", price: 139, stock: 20 },
    ],
  },
  {
    _id: "product-3",
    name: "Souris verticale",
    description: "Souris ergonomique sans fil",
    price: 59,
    categories: [
      { id: "accessories", name: "Accessoires" },
      { id: "ergonomics", name: "Ergonomie" },
    ],
    stock: { quantity: 30, reserved: 0, warehouse: "PAR" },
    variants: [{ color: "grey", price: 59, stock: 30 }],
  },
  {
    _id: "product-4",
    name: "Écran 27 pouces",
    description: "Écran QHD pour poste de travail",
    price: 299,
    categories: [{ id: "accessories", name: "Accessoires" }],
    stock: { quantity: 8, reserved: 1, warehouse: "LIL" },
    variants: [{ color: "black", price: 299, stock: 8 }],
  },
  {
    _id: "product-5",
    name: "Laptop Air 13",
    description: "Ordinateur portable léger",
    price: 1199,
    categories: [{ id: "computers", name: "Ordinateurs" }],
    stock: { quantity: 5, reserved: 0, warehouse: "PAR" },
    variants: [
      { color: "gold", price: 1199, stock: 5 },
      { color: "silver", price: 1699, stock: 0 },
    ],
  },
  {
    _id: "product-6",
    name: "Repose-poignets",
    description: "Repose-poignets en mousse",
    price: 25,
    categories: [{ id: "ergonomics", name: "Ergonomie" }],
    stock: { quantity: 100, reserved: 10, warehouse: "LYS" },
    variants: [{ color: "black", price: 25, stock: 100 }],
  },
]);

db.customers.insertMany([
  { _id: "customer-1", name: "Alice Martin", email: "alice@example.com", country: "FR" },
  { _id: "customer-2", name: "Nassim Bernard", email: "nassim@example.com", country: "FR" },
  { _id: "customer-3", name: "Emma Peeters", email: "emma@example.com", country: "BE" },
]);

db.commands.insertMany([
  {
    _id: "command-1",
    customer: { id: "customer-1", name: "Alice Martin", country: "FR" },
    status: "paid",
    createdAt: new Date("2026-09-01T10:00:00Z"),
    lines: [
      { productId: "product-1", productName: "Laptop Pro 14", categoryId: "computers", quantity: 1, unitPrice: 1499 },
      { productId: "product-2", productName: "Clavier mécanique", categoryId: "accessories", quantity: 1, unitPrice: 129 },
    ],
  },
  {
    _id: "command-2",
    customer: { id: "customer-1", name: "Alice Martin", country: "FR" },
    status: "pending",
    createdAt: new Date("2026-09-02T14:30:00Z"),
    lines: [
      { productId: "product-3", productName: "Souris verticale", categoryId: "accessories", quantity: 2, unitPrice: 59 },
    ],
  },
  {
    _id: "command-3",
    customer: { id: "customer-2", name: "Nassim Bernard", country: "FR" },
    status: "paid",
    createdAt: new Date("2026-08-20T09:15:00Z"),
    lines: [
      { productId: "product-3", productName: "Souris verticale", categoryId: "accessories", quantity: 3, unitPrice: 59 },
      { productId: "product-6", productName: "Repose-poignets", categoryId: "ergonomics", quantity: 2, unitPrice: 25 },
    ],
  },
  {
    _id: "command-4",
    customer: { id: "customer-3", name: "Emma Peeters", country: "BE" },
    status: "paid",
    createdAt: new Date("2026-09-05T16:45:00Z"),
    lines: [
      { productId: "product-5", productName: "Laptop Air 13", categoryId: "computers", quantity: 1, unitPrice: 1199 },
      { productId: "product-4", productName: "Écran 27 pouces", categoryId: "accessories", quantity: 2, unitPrice: 299 },
      { productId: "product-2", productName: "Clavier mécanique", categoryId: "accessories", quantity: 1, unitPrice: 129 },
    ],
  },
  {
    _id: "command-5",
    customer: { id: "customer-2", name: "Nassim Bernard", country: "FR" },
    status: "cancelled",
    createdAt: new Date("2026-09-06T11:00:00Z"),
    lines: [
      { productId: "product-1", productName: "Laptop Pro 14", categoryId: "computers", quantity: 1, unitPrice: 1499 },
    ],
  },
  {
    _id: "command-6",
    customer: { id: "customer-1", name: "Alice Martin", country: "FR" },
    status: "paid",
    createdAt: new Date("2026-09-10T08:20:00Z"),
    lines: [
      { productId: "product-3", productName: "Souris verticale", categoryId: "accessories", quantity: 1, unitPrice: 59 },
      { productId: "product-6", productName: "Repose-poignets", categoryId: "ergonomics", quantity: 4, unitPrice: 25 },
      { productId: "product-2", productName: "Clavier mécanique", categoryId: "accessories", quantity: 2, unitPrice: 129 },
    ],
  },
]);

import type { NewProduct, Product, ProductUpdate } from "../sharedTypes";

let products: Product[] = [
  { id: 1, name: "Tai nghe Studio", price: 890000, status: "active" },
  { id: 2, name: "Bàn phím cơ Nâu", price: 1250000, status: "active" },
  { id: 3, name: "Đèn bàn Mini", price: 420000, status: "draft" },
  { id: 4, name: "Sổ tay Linen", price: 180000, status: "active" },
];

export function listProducts(): Product[] {
  return [...products];
}

export function addProduct(input: NewProduct): Product {
  const product: Product = { id: Date.now(), ...input };
  products = [product, ...products];
  return product;
}

export function editProduct(id: number, changes: ProductUpdate): Product | null {
  const product = products.find((item) => item.id === id);
  if (!product) return null;
  Object.assign(product, changes);
  return product;
}

export function removeProduct(id: number): boolean {
  const nextProducts = products.filter((product) => product.id !== id);
  if (nextProducts.length === products.length) return false;
  products = nextProducts;
  return true;
}

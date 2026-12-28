import { apiRequest } from "./apiClient";
import type { NewProduct, Product, ProductUpdate } from "./types";

export function getProducts(): Promise<Product[]> {
  return apiRequest<Product[]>("/api/products");
}

export function createProduct(input: NewProduct): Promise<Product> {
  return apiRequest<Product>("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function updateProduct(id: number, changes: ProductUpdate): Promise<Product> {
  return apiRequest<Product>(`/api/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
}

export function deleteProduct(id: number): Promise<void> {
  return apiRequest<void>(`/api/products/${id}`, { method: "DELETE" });
}

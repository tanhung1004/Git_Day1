export type ProductStatus = "active" | "draft";

export interface Product {
  id: number;
  name: string;
  price: number;
  status: ProductStatus;
}

export type NewProduct = Pick<Product, "name" | "price" | "status">;
export type ProductUpdate = Partial<NewProduct>;

export interface LoginResult {
  token: string;
  email: string;
}

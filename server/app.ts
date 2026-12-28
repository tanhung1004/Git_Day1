import express from "express";
import authRoutes from "./authRoutes";
import productRoutes from "./productRoutes";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/api/auth", authRoutes);
  app.use("/api/products", productRoutes);
  return app;
}

// lắp rapd ứng dụng express
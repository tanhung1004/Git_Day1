import { Router } from "express";
import type { NewProduct, ProductStatus, ProductUpdate } from "../sharedTypes";
import { requireAuth } from "./requireAuth";
import { addProduct, editProduct, listProducts, removeProduct } from "./productService";

const router = Router();
router.use(requireAuth);

function isProductStatus(value: unknown): value is ProductStatus {
  return value === "active" || value === "draft";
}

router.get("/", (_request, response) => {
  response.json(listProducts());
});

router.post("/", (request, response) => {
  const body = (request.body ?? {}) as Record<string, unknown>;
  const { name, price, status } = body;
  if (
    typeof name !== "string" || name.trim().length === 0 ||
    typeof price !== "number" || !Number.isFinite(price) || price < 0 ||
    !isProductStatus(status)
  ) {
    response.status(400).json({ message: "Tên, giá hoặc trạng thái chưa hợp lệ." });
    return;
  }

  const input: NewProduct = { name: name.trim(), price, status };
  response.status(201).json(addProduct(input));
});

router.patch("/:id", (request, response) => {
  const id = Number(request.params.id);
  const body = (request.body ?? {}) as Record<string, unknown>;
  const changes: ProductUpdate = {};

  if (body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim().length === 0) {
      response.status(400).json({ message: "Tên sản phẩm không hợp lệ." });
      return;
    }
    changes.name = body.name.trim();
  }
  if (body.price !== undefined) {
    if (typeof body.price !== "number" || !Number.isFinite(body.price) || body.price < 0) {
      response.status(400).json({ message: "Giá sản phẩm không hợp lệ." });
      return;
    }
    changes.price = body.price;
  }
  if (body.status !== undefined) {
    if (!isProductStatus(body.status)) {
      response.status(400).json({ message: "Trạng thái không hợp lệ." });
      return;
    }
    changes.status = body.status;
  }

  const updated = editProduct(id, changes);
  if (!updated) {
    response.status(404).json({ message: "Không tìm thấy sản phẩm." });
    return;
  }
  response.json(updated);
});

router.delete("/:id", (request, response) => {
  const removed = removeProduct(Number(request.params.id));
  if (!removed) {
    response.status(404).json({ message: "Không tìm thấy sản phẩm." });
    return;
  }
  response.status(204).send();
});

export default router;

import { useState } from "react";
import type { FormEvent } from "react";
import type { NewProduct, ProductStatus } from "./types";

interface ProductFormModalProps {
  busy: boolean;
  onClose: () => void;
  onSubmit: (product: NewProduct) => Promise<void>;
}

export default function ProductFormModal({ busy, onClose, onSubmit }: ProductFormModalProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState<ProductStatus>("active");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({ name: name.trim(), price: Number(price), status });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <form className="product-form" onSubmit={(event) => void submit(event)}>
        <div className="form-top">
          <div><div className="eyebrow">THÊM VÀO BỘ SƯU TẬP</div><h2>Món mới nè.</h2></div>
          <button type="button" className="close-button" onClick={onClose}>×</button>
        </div>
        <label>Tên sản phẩm<input required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} placeholder="Ví dụ: Cốc gốm buổi sáng" autoFocus /></label>
        <label>Giá bán (₫)<input required min="0" type="number" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="250000" /></label>
        <label>Trạng thái<select value={status} onChange={(event) => setStatus(event.target.value as ProductStatus)}><option value="active">Đang bán</option><option value="draft">Bản nháp</option></select></label>
        <button className="primary-button form-submit" disabled={busy}>{busy ? "Đang lưu…" : "Thêm vào kho  ↗"}</button>
      </form>
    </div>
  );
}

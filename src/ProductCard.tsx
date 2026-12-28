import type { Product } from "./types";

const artwork = ["🎧", "⌨️", "💡", "📓", "🧺", "🪴"];
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });

interface ProductCardProps {
  product: Product;
  index: number;
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
}

export default function ProductCard({ product, index, onDelete, onToggleStatus }: ProductCardProps) {
  const isActive = product.status === "active";
  return (
    <article className="product-card">
      <div className={`product-art art-${index % 4}`}>
        <span className="art-index">MÓN · {String(index + 1).padStart(2, "0")}</span>
        <span className="product-emoji">{artwork[index % artwork.length]}</span>
        <span className="art-circle" />
        <button className="more-button" onClick={() => onDelete(product)} aria-label={`Xóa ${product.name}`} title="Xóa sản phẩm">···</button>
      </div>
      <div className="product-info">
        <div className="product-title-row">
          <h3>{product.name}</h3>
          <span className={isActive ? "status active-status" : "status draft-status"}>
            <i /> {isActive ? "Đang bán" : "Bản nháp"}
          </span>
        </div>
        <div className="product-bottom">
          <strong>{money.format(product.price)}</strong>
          <button className="status-action" onClick={() => onToggleStatus(product)}>
            {isActive ? "Ẩn món" : "Mở bán"} <span>↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}

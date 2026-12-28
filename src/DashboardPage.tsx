import { useEffect, useMemo, useState } from "react";
import { createProduct, deleteProduct, getProducts, updateProduct } from "./api";
import ProductCard from "./ProductCard";
import ProductFormModal from "./ProductFormModal";
import type { NewProduct, Product, ProductStatus } from "./types";

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });

interface DashboardPageProps {
  accountEmail: string;
  onLogout: () => Promise<void>;
}

export default function DashboardPage({ accountEmail, onLogout }: DashboardPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | ProductStatus>("all");
  const [activeSection, setActiveSection] = useState<"products" | "insights">(() =>
    window.location.hash === "#insights" ? "insights" : "products",
  );
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function refreshProducts() {
    setLoading(true);
    setError("");
    try {
      setProducts(await getProducts());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không tải được sản phẩm.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refreshProducts(); }, []);
  useEffect(() => {
    const syncActiveSection = () => {
      setActiveSection(window.location.hash === "#insights" ? "insights" : "products");
    };
    window.addEventListener("hashchange", syncActiveSection);
    return () => window.removeEventListener("hashchange", syncActiveSection);
  }, []);

  const visibleProducts = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase("vi");
    return products.filter((product) => {
      const matchesName = product.name.toLocaleLowerCase("vi").includes(keyword);
      return matchesName && (filter === "all" || product.status === filter);
    });
  }, [filter, products, search]);

  const activeCount = products.filter((product) => product.status === "active").length;
  const totalValue = products.reduce((total, product) => total + product.price, 0);

  async function handleCreate(input: NewProduct) {
    setSaving(true);
    setError("");
    try {
      const created = await createProduct(input);
      setProducts((current) => [created, ...current]);
      setShowForm(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa thêm được sản phẩm.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Xóa “${product.name}” khỏi kho Hugis?`)) return;
    try {
      await deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa xóa được sản phẩm.");
    }
  }

  async function toggleStatus(product: Product) {
    const status: ProductStatus = product.status === "active" ? "draft" : "active";
    try {
      const updated = await updateProduct(product.id, { status });
      setProducts((current) => current.map((item) => item.id === updated.id ? updated : item));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa cập nhật được sản phẩm.");
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Hugis home"><span className="brand-mark">H</span><span>hugis<span className="brand-dot">.</span></span></a>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Điều hướng chính">
          <a className={activeSection === "products" ? "nav-link active" : "nav-link muted"} href="#products" onClick={() => setActiveSection("products")} aria-current={activeSection === "products" ? "page" : undefined}><span className="nav-icon">▦</span> Sản phẩm</a>
          <a className={activeSection === "insights" ? "nav-link active" : "nav-link muted"} href="#insights" onClick={() => setActiveSection("insights")} aria-current={activeSection === "insights" ? "page" : undefined}><span className="nav-icon">◷</span> Tổng quan</a>
        </nav>
        <div className="sidebar-note"><span className="note-spark">✳</span><p>Gọn gàng từng món.<br />Nhẹ nhàng từng ngày.</p></div>
        <button className="profile" onClick={() => void onLogout()} title="Đăng xuất" aria-label="Đăng xuất">
          <div className="avatar">H</div><div><strong>{accountEmail.split("@")[0]}</strong><small>Đăng xuất</small></div><span className="profile-more">Thoát ↗</span>
        </button>
      </aside>

      <main id="top" className="main-content">
        <header className="topbar"><div className="breadcrumb">Hugis <span>/</span> {activeSection === "insights" ? "Tổng quan" : "Sản phẩm"}</div><div className="local-pill"><i /> Chạy trên máy bạn</div></header>
        <section className="welcome-row">
          <div><div className="eyebrow">GÓC NHỎ CỦA BẠN <span>✳</span></div><h1>Kho hàng <em>nhẹ tênh.</em></h1><p className="subtitle">Chăm chút cửa hàng của bạn, theo cách thật nhẹ nhàng.</p></div>
          <button className="primary-button" onClick={() => setShowForm(true)}><span>＋</span> Thêm sản phẩm</button>
        </section>

        <section id="insights" className="stats-grid" aria-label="Tóm tắt kho hàng">
          <article className="stat-card stat-dark"><div className="stat-top"><span>Tổng sản phẩm</span><span className="stat-symbol">↗</span></div><strong>{products.length.toString().padStart(2, "0")}</strong><small>món trong bộ sưu tập</small><div className="stat-orbit">✳</div></article>
          <article className="stat-card"><div className="stat-top"><span>Đang hiển thị</span><span className="stat-symbol green">●</span></div><strong>{activeCount.toString().padStart(2, "0")}</strong><small>đang mở bán</small><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div></article>
          <article className="stat-card"><div className="stat-top"><span>Giá trị niêm yết</span><span className="stat-symbol">◒</span></div><strong className="stat-money">{money.format(totalValue)}</strong><small>tổng giá các sản phẩm</small><div className="stat-line" /></article>
        </section>

        <section id="products" className="product-section">
          <div className="section-heading"><div><div className="eyebrow">BỘ SƯU TẬP CỦA BẠN</div><h2>Sản phẩm <span>{products.length}</span></h2></div><div className="view-toggle"><button className="selected" aria-label="Dạng lưới">▦</button><button aria-label="Dạng danh sách">☰</button></div></div>
          <div className="toolbar">
            <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tìm một món đồ..." /><kbd>⌘ K</kbd></label>
            <div className="filters" aria-label="Lọc trạng thái">
              <button className={filter === "all" ? "filter active-filter" : "filter"} onClick={() => setFilter("all")}>Tất cả</button>
              <button className={filter === "active" ? "filter active-filter" : "filter"} onClick={() => setFilter("active")}><i className="dot green-dot" /> Đang bán</button>
              <button className={filter === "draft" ? "filter active-filter" : "filter"} onClick={() => setFilter("draft")}><i className="dot gray-dot" /> Bản nháp</button>
            </div>
          </div>
          {error && <div className="error-banner" role="alert">{error}<button onClick={() => setError("")}>Đóng</button></div>}
          {loading ? <div className="empty-state">Đang sắp xếp kệ hàng…</div> : visibleProducts.length === 0 ? (
            <div className="empty-state"><span>◌</span><strong>Chưa tìm thấy món này</strong><small>Thử từ khóa khác hoặc thêm sản phẩm mới nhé.</small></div>
          ) : (
            <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onDelete={(item) => void handleDelete(item)} onToggleStatus={(item) => void toggleStatus(item)} />)}</div>
          )}
        </section>
        <footer className="footer"><span>MADE FOR YOUR LITTLE THINGS</span><span>Hugis <b>✳</b> Local edition</span></footer>
      </main>
      {showForm && <ProductFormModal busy={saving} onClose={() => setShowForm(false)} onSubmit={handleCreate} />}
    </div>
  );
}

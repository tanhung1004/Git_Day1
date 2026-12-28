import { useState } from "react";
import type { FormEvent } from "react";

interface LoginScreenProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("admin@hugis.local");
  const [password, setPassword] = useState("hugis123");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onLogin(email, password);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Đăng nhập chưa thành công.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-art-panel">
        <a className="login-brand" href="#login"><span className="brand-mark">H</span> hugis<span className="brand-dot">.</span></a>
        <div className="login-art-copy">
          <span className="login-kicker">YOUR LITTLE CORNER OF THE INTERNET</span>
          <h1>Những món<br />đồ nhỏ.<br /><em>Một ngày đẹp.</em></h1>
          <p>Chăm chút cửa hàng của bạn, theo cách thật nhẹ nhàng.</p>
        </div>
        <div className="login-orbit orbit-one">✳</div>
        <div className="login-orbit orbit-two">✦</div>
        <div className="login-art-foot"><span>HUGIS / LOCAL SHOP</span><span>01 — 04</span></div>
      </section>
      <section className="login-form-panel" id="login">
        <div className="login-form-wrap">
          <div className="eyebrow">HELLO AGAIN <span>✳</span></div>
          <h2>Về nhà thôi.</h2>
          <p className="login-subtitle">Đăng nhập để ghé thăm kho hàng nhỏ của bạn.</p>
          <form className="login-form" onSubmit={(event) => void submit(event)}>
            <label>Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label>Mật khẩu<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            {error && <div className="login-error" role="alert">{error}</div>}
            <button className="primary-button login-submit" disabled={busy}>{busy ? "Đang mở cửa…" : "Đăng nhập  ↗"}</button>
          </form>
          <div className="demo-hint"><span>✳</span><div><strong>Tài khoản demo local</strong><small>admin@hugis.local · hugis123</small></div></div>
          <div className="login-legal">LOCAL MODE <i /> Chỉ chạy trên máy của bạn</div>
        </div>
      </section>
    </main>
  );
}

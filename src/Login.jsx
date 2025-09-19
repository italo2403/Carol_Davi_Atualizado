// src/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/* ===== CSS EMBUTIDO (layout, tema roxo, card, acessibilidade e lp-*) ===== */
const CSS = `
:root{
  --bg1:#4b1f5e;        /* fundo roxo base */
  --bg2:#5a276b;        /* variação gradiente */
  --accent:#6d2a8a;     /* roxo acento */
  --card:#ffffff;
  --text:#1f2937;
  --muted:#6b7280;
  --border:#e5e7eb;
  --brand:#3b82f6;      /* azul Escola+ */
  --cta:#6e2b88;        /* botão Entrar */
  --cta-press:#5a2170;
  --focus:#7c3aed33;    /* foco acessível */
}
*{box-sizing:border-box}
html,body,#root{height:100%}
body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto}

.login-page{
  min-height:100vh;
  display:flex;
  background: radial-gradient(1200px 800px at 20% 30%, var(--bg2), var(--bg1));
  color:#fff;
  overflow:hidden;
}

/* ===== Coluna esquerda (arte/astronauta) ===== */
.art{
  position:relative;
  flex:1.1;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:56px 24px;
}
.art .orbs{
  position:absolute; inset:0; pointer-events:none; opacity:.45;
  background:
    radial-gradient(380px 280px at 32% 42%, #0000 70%, #0002 71% 72%, #0000 73%) ,
    radial-gradient(240px 240px at 90% 25%, #0000 70%, #0002 71% 72%, #0000 73%),
    radial-gradient(560px 420px at 18% 70%, #0000 70%, #0002 71% 72%, #0000 73%);
}
.art .lines{
  position:absolute; inset:0; pointer-events:none; opacity:.18;
  background-image:
    repeating-linear-gradient(120deg,#fff2 0 2px, #0000 2px 120px),
    repeating-linear-gradient( 60deg,#fff2 0 2px, #0000 2px 140px);
}
.hero{
  max-width:720px; width:100%;
  display:grid; gap:24px;
  grid-template-columns: 1fr;
  place-items:start;
}
.heading{ font-size: clamp(28px, 4vw, 40px); line-height:1.1; font-weight:800; letter-spacing:.2px; }
.sub{ color:#e8def3; font-size:16px; max-width:520px; }

/* ===== Astronauta ===== */
.astronaut{
  width: clamp(220px, 40vw, 360px);
  height: auto;
  filter: drop-shadow(0 18px 40px #0006);
}

/* ===== Coluna direita (card de login) ===== */
.panel{ flex:1; display:flex; align-items:center; justify-content:center; padding:32px; }
.card{
  width:100%;
  max-width:560px;
  background:var(--card);
  color:var(--text);
  border:1px solid var(--border);
  border-radius:18px;
  box-shadow: 0 20px 70px #00000033;
  padding:28px;
}
.card header{ display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; }
.brand{ display:flex; align-items:center; gap:12px; font-weight:800; font-size:20px; color:inherit; text-decoration:none; }
.brand .logo{width:16px;height:16px;border-radius:4px;background:var(--brand)}

h1{ margin:14px 0 4px; font-size: clamp(26px, 3vw, 36px); line-height:1.1; }
.help{ color:var(--muted); margin-bottom:14px }

/* ===== Botões base ===== */
.link{ color:#334155; text-decoration:underline; text-underline-offset:2px }
.btn{ display:inline-flex; align-items:center; justify-content:center; padding:12px 18px; border-radius:12px; border:0; font-weight:700; cursor:pointer; }
.btn.primary{ background:var(--cta); color:#fff }
.btn.primary:active{ background:var(--cta-press) }

/* ===== Responsividade ===== */
@media (max-width: 980px){
  .login-page{ flex-direction:column; }
  .panel{ padding-top:0 }
  .art{ padding:28px 20px 8px }
  .hero{ place-items:center; text-align:center }
  .sub{ text-align:center }
}

/* ====== Botões e Dialog (Acessibilidade) ====== */
.lp-btn-secondary,
.lp-btn-primary,
.lp-btn-ghost,
.lp-btn-tertiary{
  border:1px solid var(--border);
  background:#fff;
  color:#111827;
  padding:8px 12px;
  border-radius:10px;
  font-size:14px;
  cursor:pointer;
}
.lp-btn-primary{
  background: var(--cta);
  color:#fff;
  border:0;
  font-weight:700;
}
.lp-btn-ghost{ background: transparent; border-color: transparent; color:#374151; }
.lp-btn-tertiary{ background:#f8fafc; }

.lp-dialog{ border:0; padding:0; border-radius:16px; width:min(560px, 92vw); box-shadow: 0 30px 80px #0008; }
.lp-dialog::backdrop{ background:#0008; }
.lp-dialog-card{ background:#fff; color:#111827; border:1px solid var(--border); border-radius:16px; padding:20px; }
.lp-dialog-header{ display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:16px; }
.lp-dialog-grid{ display:grid; gap:12px; grid-template-columns: repeat(2, minmax(0,1fr)); }
.lp-check{ display:flex; align-items:center; gap:10px; }
.lp-dialog-actions{ display:flex; justify-content:flex-end; gap:12px; margin-top:16px; }

/* ====== Seletor de papel e Form lp-* ====== */
.lp-role{ display:flex; gap:8px; flex-wrap:wrap; margin:16px 0; }
.lp-role-item{
  display:flex; align-items:center; gap:10px;
  padding:10px 12px; border-radius:999px; border:1px solid var(--border);
  background:#f8fafc; color:#111827; font-size:14px;
}
.lp-role-item input{ accent-color: var(--brand); }
.lp-role-item.is-active{ outline:3px solid var(--focus); }

.lp-form{ display:grid; gap:14px; }
.lp-field{ display:grid; gap:8px; }
.lp-label{ font-weight:600; color:#111827; }
.lp-input{
  width:100%; padding:12px 14px; font-size:16px; border-radius:12px;
  border:1px solid var(--border); background:#fff;
}
.lp-input:focus{ outline:3px solid var(--focus); border-color:#c4b5fd; }
.lp-input-group{ display:flex; gap:10px; align-items:center; }
.lp-input-hasbtn{ flex:1; }
.lp-row-between{ display:flex; justify-content:space-between; align-items:center; gap:12px; }

.lp-alert{
  display:flex; align-items:center; gap:10px;
  background:#fef2f2; color:#991b1b; border:1px solid #fecaca;
  padding:10px 12px; border-radius:10px;
}
.lp-alert-icon{ font-weight:800; }
.lp-alert-text{ font-size:14px; }

.lp-btn-primary.lp-submit{ padding:12px 18px; border-radius:12px; }
.lp-sep{ height:1px; background:var(--border); margin:12px 0; }
.lp-actions-secondary{ display:flex; gap:12px; flex-wrap:wrap; }
.lp-footer-links{ display:flex; gap:10px; flex-wrap:wrap; color:#334155; margin-top:10px; }

/* ====== Modos de Acessibilidade (escopados no container) ====== */
.login-page.a11y-contrast{
  --bg1:#000000; --bg2:#111213;
  --card:#000;
  --text:#ffffff;
  --muted:#d1d5db;
  --border:#374151;
  --brand:#60a5fa;
  --cta:#8b5cf6;
  --cta-press:#6d28d9;
  --focus:#ffffff55;
}
.login-page.a11y-font{ font-size:112.5%; } /* ~18px base */
.login-page.a11y-space .lp-field{ margin:18px 0 }
.login-page.a11y-space .hero{ gap:32px }
.login-page.a11y-space .lp-btn-primary{ padding:14px 22px }
.login-page.a11y-reduce *{ animation:none !important; transition:none !important; }
`;

export default function Login() {
  // Papel e formulário
  const [role, setRole] = useState("auto"); // ["auto","aluno","professor","gestor"]
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Acessibilidade
  const [highContrast, setHighContrast] = useState(false);
  const [largeFont, setLargeFont] = useState(false);
  const [spacious, setSpacious] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const navigate = useNavigate();

  const labelId = role === "aluno" ? "Matrícula ou CPF" : "E-mail institucional";

  function onSubmit(e){
    e.preventDefault();
    setError("");
    setLoading(true);
    try{
      if(!identifier || !password){
        setError("Preencha identificação e senha.");
        return;
      }
      // Validação demo:
      // navigate("/"); // habilite se quiser redirecionar
      alert("Login enviado (demo)");
    } finally {
      setLoading(false);
    }
  }

  const a11yClass =
    (highContrast ? " a11y-contrast" : "") +
    (largeFont ? " a11y-font" : "") +
    (spacious ? " a11y-space" : "") +
    (reduceMotion ? " a11y-reduce" : "");

  return (
    <div className={`login-page${a11yClass}`}>
      <style>{CSS}</style>

      {/* ===== Lado Esquerdo: Arte, título e astronauta ===== */}
      <section className="art">
        <div className="orbs" />
        <div className="lines" />
        <div className="hero">
          <div className="heading">Entrar na plataforma</div>
          <p className="sub">Use seu e-mail institucional ou matrícula.</p>
          <Astronaut className="astronaut" />
        </div>
      </section>

      {/* ===== Lado Direito: Card ===== */}
      <section className="panel">
        <div className="card" role="region" aria-label="Acesso à plataforma">
          <header>
            <Link to="/" className="brand" aria-label="Ir para a página inicial">
         
            </Link>
            <button
              type="button"
              className="lp-btn-secondary"
              aria-haspopup="dialog"
              aria-controls="painel-acess"
              onClick={() => document.getElementById("painel-acess").showModal()}
            >
              Acessibilidade
            </button>
          </header>

          <h1>Entrar na plataforma</h1>
          <p className="help">Use seu e-mail institucional ou matrícula.</p>

          {/* Seletor de papel (opcional) */}
          <div className="lp-role" role="radiogroup" aria-label="Selecione seu perfil (opcional)">
            {["auto", "aluno", "professor", "gestor"].map((r) => (
              <label key={r} className={"lp-role-item " + (role === r ? "is-active" : "")}>
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={role === r}
                  onChange={() => setRole(r)}
                  aria-checked={role === r}
                />
                <span className="lp-role-text">
                  {r === "auto" ? "Automático" : r.charAt(0).toUpperCase() + r.slice(1)}
                </span>
              </label>
            ))}
          </div>

          {/* Formulário LP */}
          <form className="lp-form" onSubmit={onSubmit} noValidate>
            <div className="lp-field">
              <label className="lp-label" htmlFor="idField">
                {labelId}
              </label>
              <input
                id="idField"
                className="lp-input"
                type="text"
                inputMode={role === "aluno" ? "numeric" : "email"}
                autoComplete="username"
                placeholder={role === "aluno" ? "00012345 ou 000.000.000-00" : "nome@escola.edu.br"}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                aria-required="true"
                aria-invalid={error ? "true" : "false"}
              />
            </div>

            <div className="lp-field">
              <label className="lp-label" htmlFor="pwdField">Senha</label>
              <div className="lp-input-group">
                <input
                  id="pwdField"
                  className="lp-input lp-input-hasbtn"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-required="true"
                  aria-invalid={error ? "true" : "false"}
                />
                <button
                  type="button"
                  className="lp-btn-tertiary lp-btn-show"
                  aria-pressed={showPwd}
                  onClick={() => setShowPwd((v) => !v)}
                >
                  {showPwd ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>

            <div className="lp-row-between">
              <label className="lp-check">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Lembrar meu acesso</span>
              </label>
              <Link className="lp-btn-secondary" to="/recuperar-senha">
                Esqueci minha senha
              </Link>
            </div>

            {error && (
              <div className="lp-alert" role="alert" aria-live="polite">
                <span className="lp-alert-icon" aria-hidden="true">!</span>
                <span className="lp-alert-text">{error}</span>
              </div>
            )}

            <button className="lp-btn-primary lp-submit" type="submit" disabled={loading}>
              {loading ? "Entrando…" : "Entrar"}
            </button>

            <div className="lp-sep" role="separator" aria-hidden="true" />

            <div className="lp-actions-secondary">
              <Link className="lp-btn-secondary" to="/criar-conta">Criar conta</Link>
              <Link className="lp-btn-ghost" to="/solicitar-acesso">Solicitar acesso</Link>
            </div>
          </form>

          <footer className="lp-footer-links">
            <a href="#termos" onClick={(e) => e.preventDefault()}>Termos</a>
            <span>•</span>
            <a href="#priv" onClick={(e) => e.preventDefault()}>Privacidade</a>
            <span>•</span>
            <a href="#ajuda" onClick={(e) => e.preventDefault()}>Ajuda</a>
          </footer>
        </div>
      </section>

      {/* ===== Painel de Acessibilidade ===== */}
      <dialog id="painel-acess" className="lp-dialog" aria-label="Opções de acessibilidade">
        <form method="dialog" className="lp-dialog-card" onSubmit={(e) => e.stopPropagation()}>
          <header className="lp-dialog-header">
            <h2>Acessibilidade</h2>
            <button
              type="button"
              className="lp-btn-ghost"
              onClick={() => document.getElementById("painel-acess").close()}
              aria-label="Fechar"
            >
              Fechar
            </button>
          </header>
          <div className="lp-dialog-grid">
            <label className="lp-check">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
              />
              <span>Alto contraste</span>
            </label>
            <label className="lp-check">
              <input
                type="checkbox"
                checked={largeFont}
                onChange={(e) => setLargeFont(e.target.checked)}
              />
              <span>Fonte maior</span>
            </label>
            <label className="lp-check">
              <input
                type="checkbox"
                checked={spacious}
                onChange={(e) => setSpacious(e.target.checked)}
              />
              <span>Layout mais espaçado</span>
            </label>
            <label className="lp-check">
              <input
                type="checkbox"
                checked={reduceMotion}
                onChange={(e) => setReduceMotion(e.target.checked)}
              />
              <span>Reduzir animações</span>
            </label>
          </div>
          <div className="lp-dialog-actions">
            <button
              type="button"
              className="lp-btn-secondary"
              onClick={() => {
                setHighContrast(false);
                setLargeFont(false);
                setSpacious(false);
                setReduceMotion(false);
              }}
            >
              Redefinir
            </button>
            <button
              type="button"
              className="lp-btn-primary"
              onClick={() => document.getElementById("painel-acess").close()}
            >
              Aplicar
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}

/* ====== SVG do Astronauta (ilustração leve) ====== */
function Astronaut({ className="" }) {
  return (
    <svg className={className} viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0" stopColor="#9e77ff"/>
          <stop offset="1" stopColor="#5c2a85"/>
        </linearGradient>
      </defs>
      <circle cx="220" cy="230" r="170" fill="#00000022"/>
      <path d="M45 330c60-10 110 20 150 60" fill="none" stroke="#c8b6ff" strokeWidth="10" strokeLinecap="round" opacity=".7"/>
      <g transform="translate(140,120)">
        <circle cx="110" cy="70" r="66" fill="#2c3e50"/>
        <circle cx="90" cy="55" r="12" fill="#fff" opacity=".8"/>
        <circle cx="96" cy="46" r="6" fill="#fff" opacity=".6"/>
        <circle cx="110" cy="70" r="74" fill="none" stroke="#e8e6ff" strokeWidth="18"/>
        <rect x="64" y="130" rx="26" ry="26" width="96" height="94" fill="#ece9ff" stroke="#d8d4ff" strokeWidth="10"/>
        <rect x="102" y="166" width="20" height="16" rx="6" fill="url(#g1)" opacity=".8"/>
        <g fill="#ece9ff" stroke="#d8d4ff" strokeWidth="10">
          <rect x="18" y="140" rx="20" width="52" height="30"/>
          <rect x="160" y="140" rx="20" width="52" height="30"/>
        </g>
        <g fill="#ff9d35">
          <circle cx="18" cy="156" r="14"/>
          <circle cx="212" cy="156" r="14"/>
        </g>
        <g fill="#ece9ff" stroke="#d8d4ff" strokeWidth="10">
          <rect x="76" y="226" rx="18" width="30" height="58"/>
          <rect x="118" y="226" rx="18" width="30" height="58"/>
        </g>
        <g fill="#6f5aa8">
          <rect x="70" y="278" rx="12" width="44" height="20"/>
          <rect x="112" y="278" rx="12" width="44" height="20"/>
        </g>
      </g>
      <g transform="translate(30,180)">
        <rect x="0" y="0" rx="14" width="90" height="46" fill="#3a1b49"/>
        <circle cx="20" cy="22" r="4" fill="#fff"/>
        <circle cx="36" cy="22" r="4" fill="#fff"/>
        <circle cx="52" cy="22" r="4" fill="#fff"/>
      </g>
      <g transform="translate(340,200)" opacity=".5">
        <path d="M0 20c18-28 46-28 64 0M0 20c18 28 46 28 64 0" fill="none" stroke="#3a1b49" strokeWidth="14" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

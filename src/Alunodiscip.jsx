// AlunoDisciplinas.jsx
import { useMemo, useState, useRef, useEffect } from "react";
import {
  Search,
  Home,
  ClipboardList,
  BookOpenText,
  BarChart3,
  CreditCard,
  Bot,
  MessageSquareText,
  Clock,
  Sparkles,
  Book
} from "lucide-react";

/* ===== CSS EMBUTIDO ===== */
const CSS = `
:root{ --bg:#f8fafc; --text:#0f172a; --muted:#64748b; --card:#fff; --border:#e2e8f0; --primary:#2563eb; }
*{box-sizing:border-box} body{margin:0}
.dashboard{min-height:100vh;display:flex;background:var(--bg);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto}

/* Sidebar */
.sidebar{width:256px;display:flex;flex-direction:column;justify-content:space-between;background:#fff;border-right:1px solid var(--border);padding:16px;position:sticky;top:0;height:100vh}
.logo{font-weight:700;font-size:18px;margin:8px 0 16px}
.nav{display:flex;flex-direction:column;gap:6px}
.nav a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;color:#334155;text-decoration:none}
.nav a:hover{background:#f1f5f9}
.upgrade button{width:100%;padding:10px 12px;border:none;border-radius:12px;background:linear-gradient(135deg,#6366f1,#3b82f6);color:#fff;font-weight:600;cursor:pointer}

/* Main / Topbar */
.main{flex:1;display:flex;flex-direction:column;min-height:100vh}
.topbar{height:64px;display:flex;align-items:center;justify-content:flex-start;padding:0 16px;border-bottom:1px solid var(--border);backdrop-filter:saturate(1.1)}
.search-wrap{position:relative;width:100%;max-width:520px}
.search{width:100%;padding:10px 38px 10px 40px;border:1px solid var(--border);border-radius:12px;background:#fff}
.search:focus{outline:none;border-color:var(--primary);box-shadow:0 0 0 4px rgba(37,99,235,.15)}
.search-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:#94a3b8}
.kbd{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:12px;color:#94a3b8;border:1px solid var(--border);padding:2px 6px;border-radius:6px;background:#f8fafc}

/* Content + Hero */
.content{padding:24px}
.hero{position:relative;overflow:hidden;border-radius:16px;background:linear-gradient(135deg,#6366f1,#8b5cf6,#d946ef);color:#fff;padding:24px;box-shadow:0 10px 30px rgba(99,102,241,.25)}
.hero:after{content:"";position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:999px;background:rgba(255,255,255,.12);filter:blur(18px)}
.cta{margin-top:12px;background:#fff;color:#4338ca;border:none;padding:10px 14px;border-radius:12px;font-weight:700;cursor:pointer}

/* ====== TILES COLORIDOS ====== */
.section-title{margin:20px 0 12px;font-size:16px;font-weight:700}
.tiles-grid{display:grid;grid-template-columns:repeat(1,minmax(0,1fr));gap:16px}
@media(min-width:640px){.tiles-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1280px){.tiles-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.tile{position:relative;min-height:140px;border-radius:18px;padding:18px 20px;box-shadow:0 8px 18px rgba(15,23,42,.08);transition:transform .18s,box-shadow .18s;cursor:pointer}
.tile:hover{transform:translateY(-2px);box-shadow:0 14px 28px rgba(15,23,42,.12)}
.tile-text{position:relative;z-index:2}
.tile-area{font-size:.9rem;font-weight:700;opacity:.8;display:block;margin-bottom:6px;letter-spacing:.2px}
.tile-name{font-size:1.6rem;line-height:1.2;margin:0;font-weight:800}
.tile-icon{position:absolute;right:14px;bottom:10px;z-index:1;pointer-events:none}
.tile-icon svg{width:94px;height:94px}

/* Cards (extras, se usar) */
.card{position:relative;overflow:hidden;background:var(--card);border:1px solid var(--border);border-radius:16px;box-shadow:0 6px 16px rgba(15,23,42,.04);transition:box-shadow .2s,transform .15s}
.card:hover{box-shadow:0 12px 30px rgba(15,23,42,.08);transform:translateY(-1px)}
.card-content{padding:12px}
.card-header{display:flex;gap:12px;align-items:flex-start}
.card-icon{width:40px;height:40px;border-radius:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5)}
.card-title h3{margin:0;font-size:16px;font-weight:800}
.card-title p{margin:2px 0 0;color:var(--muted);font-size:13px}
.badge{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:4px 8px;font-size:12px;font-weight:600;margin-left:8px}
.badge .icon{width:14px;height:14px}
.badge.novo{background:#dcfce7;color:#166534}
.badge.hoje{background:#fef9c3;color:#854d0e}
.card-info{display:grid;grid-template-columns:1fr;gap:8px;margin-top:12px;color:#0f172a;font-size:14px}
.info-item{display:flex;gap:8px;align-items:flex-start;color:#334155}
.info-item .icon{width:16px;height:16px;color:#64748b}
.progress-bar{height:10px;background:#eef2f7;border-radius:999px;margin-top:12px}
.progress-fill{height:10px;background:var(--primary);border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}
.card.verde .card-icon{background:linear-gradient(135deg,#bbf7d0,#86efac)}
.card.roxo  .card-icon{background:linear-gradient(135deg,#e9d5ff,#c4b5fd)}
.card.rosa  .card-icon{background:linear-gradient(135deg,#ffe4e6,#fecdd3)}
.card.cinza .card-icon{background:linear-gradient(135deg,#e5e7eb,#cbd5e1)}
`;

/* ===== TILES (dados) ===== */
const SUBJECTS = [
  { id: "biologia", area: "Naturezas", nome: "Biologia", cor: "#54c257ff", corTxt: "#ffffff", icon: "bio" },
  { id: "fisica", area: "Naturezas", nome: "Física", cor: "#1E88E5", corTxt: "#ffffff", icon: "fis" },
  { id: "matematica", area: "Exatas", nome: "Matemática", cor: "#fa3939ff", corTxt: "#ffffff", icon: "math" },
  { id: "quimica", area: "Naturezas", nome: "Química", cor: "#336615d2", corTxt: "#ffffff", icon: "pyr" },
  { id: "literatura", area: "Linguagens", nome: "Literatura", cor: "#b43fdeff", corTxt: "#ffffff", icon: "book" },
  { id: "linguas-estrangeiras", area: "Linguagens", nome: "Línguas Estrangeiras", cor: "#d41ea6ff", corTxt: "#ffffffff", icon: "chat" },
  { id: "portugues", area: "Linguagens", nome: "Português", cor: "#8504fdff", corTxt: "#ffffff", icon: "page" },
  { id: "artes", area: "Linguagens", nome: "Artes", cor: "#EC407A", corTxt: "#ffffff", icon: "art" },
  { id: "filosofia", area: "Humanas", nome: "Filosofia", cor: "#455A64", corTxt: "#ffffff", icon: "think" },
  { id: "sociologia", area: "Humanas", nome: "Sociologia", cor: "#009688", corTxt: "#ffffff", icon: "think" },
  { id: "geografia", area: "Humanas", nome: "Geografia", cor: "#ffdd00ff", corTxt: "#ffffff", icon: "map" },
  { id: "historia", area: "Humanas", nome: "História", cor: "#7f5244ff", corTxt: "#ffffff", icon: "pyr" },
  { id: "ed.fisica", area: "Humanas", nome: "Ed.Física", cor: "#ce9a2aff", corTxt: "#ffffff", icon: "pyr" },
];

/* ===== DADOS BASE p/ os cards (opcional) ===== */
const DISCIPLINAS_BASE = [
  { id: "mat", nome: "Matemática", professor: "Prof. Ana Paula", progresso: 72, mural: "Prova próxima semana.", conteudo: { capitulo: 5, estado: "— Funções" }, novo: false, paraHoje: true, cor: "roxo" },
  { id: "port", nome: "Português", professor: "Prof. Carlos", progresso: 40, mural: "Entregar resumo do capítulo 3.", conteudo: { capitulo: 3, estado: "— Interpretação" }, novo: true, paraHoje: false, cor: "verde" },
  { id: "hist", nome: "História", professor: "Profa. Júlia", progresso: 55, mural: "Trabalho sobre Revolução Francesa.", conteudo: { capitulo: 8, estado: "— Idade Moderna" }, novo: false, paraHoje: false, cor: "rosa" },
  { id: "bio", nome: "Biologia", professor: "Prof. Renato", progresso: 20, mural: "Atividade de laboratório na sexta.", conteudo: { capitulo: 2, estado: "— Citologia" }, novo: false, paraHoje: false, cor: "cinza" }
];

/* ===== Rotas (alias) para as matérias pedidas ===== */
const ROUTE_MAP = {
  biologia: "/biologia",
  matematica: "/matematica",
  portugues: "/portugues",
  filosofia: "/filosofia",
    historia: "/historia",
};

/* ===== Components auxiliares ===== */
function Progress({ value }) {
  return (
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
function CardDisciplina({ d }) {
  return (
    <div className={`card ${d.cor}`}>
      <div className="card-content">
        <div className="card-header">
          <div className={`card-icon ${d.cor}`} />
          <div className="card-title">
            <h3>{d.nome}</h3>
            {d.novo && <span className="badge novo"><Sparkles className="icon" /> Novo</span>}
            {d.paraHoje && <span className="badge hoje"><Clock className="icon" /> Para hoje</span>}
            <p>{d.professor}</p>
          </div>
        </div>
        <Progress value={d.progresso} />
        <div className="card-info">
          <div className="info-item"><MessageSquareText className="icon" /><p><strong>Mural:</strong> {d.mural}</p></div>
          <div className="info-item"><Book className="icon" /><p><strong>Conteúdo:</strong> Cap. {d.conteudo.capitulo} {d.conteudo.estado}</p></div>
        </div>
      </div>
    </div>
  );
}

/* ===== Ícones SVG dos tiles ===== */
function SubjectIcon({ type }) {
  const common = { width: 84, height: 84, fill: "none", stroke: "currentColor", strokeWidth: 3 };
  switch (type) {
    case "math": return <svg {...common} viewBox="0 0 100 100"><circle cx="34" cy="66" r="16"/><path d="M70 30v40M50 50h40"/><path d="M20 30h48l-18 18"/></svg>;
    case "bio":  return <svg {...common} viewBox="0 0 100 100"><path d="M30 72c18-8 22-34 22-46M52 26c-2 10 6 24 12 30"/><path d="M42 54c6-2 18 2 24 8"/><path d="M20 60c8 0 14-2 20-6"/></svg>;
    case "fis":  return <svg {...common} viewBox="0 0 100 100"><rect x="18" y="40" width="22" height="20" rx="4"/><rect x="60" y="40" width="22" height="20" rx="4"/><path d="M40 50h20"/><path d="M88 46l8 4-8 4M4 46l-8 4 8 4"/></svg>;
    case "book": return <svg {...common} viewBox="0 0 100 100"><path d="M20 30h40v40H20z"/><path d="M60 30h20v40H60z"/><path d="M30 40h20M30 48h20M30 56h20"/></svg>;
    case "chat": return <svg {...common} viewBox="0 0 100 100"><rect x="16" y="26" width="52" height="34" rx="8"/><path d="M68 42l16 12V42a8 8 0 0 0-8-8h-8"/><circle cx="30" cy="42" r="3"/><circle cx="42" cy="42" r="3"/><circle cx="54" cy="42" r="3"/></svg>;
    case "page": return <svg {...common} viewBox="0 0 100 100"><path d="M28 20h36l12 12v48H28z"/><path d="M64 20v12h12"/><path d="M36 48h32M36 58h32M36 68h22"/></svg>;
    case "think":return <svg {...common} viewBox="0 0 100 100"><circle cx="50" cy="34" r="10"/><path d="M40 80c4-12 8-18 24-16M52 58c-6 0-12 2-16 6"/></svg>;
    case "map":  return <svg {...common} viewBox="0 0 100 100"><path d="M20 24l24 8 24-8 12 6v54l-12-6-24 8-24-8-12 6V30z"/><path d="M44 32v54M68 24v54"/></svg>;
    case "pyr":  return <svg {...common} viewBox="0 0 100 100"><path d="M50 20l26 44H24z"/><path d="M24 64l-8 14h68l-8-14"/></svg>;
    default: return null;
  }
}

/* ===== Tile clicável (link quando houver rota mapeada) ===== */
function Tile({ s }) {
  const href = ROUTE_MAP[s.id]; // só 4 matérias pedidas
  const inner = (
    <>
      <div className="tile-text">
        <span className="tile-area">{s.area}</span>
        <h4 className="tile-name">{s.nome}</h4>
      </div>
      <div className="tile-icon" style={{ color: `${s.corTxt}88` }}>
        <SubjectIcon type={s.icon} />
      </div>
    </>
  );

  const style = { background: s.cor, color: s.corTxt };

  // Se tiver rota, vira link <a>; senão, permanece <div>
  return href ? (
    <a className="tile" href={href} style={style} aria-label={`Ir para ${s.nome}`}>
      {inner}
    </a>
  ) : (
    <div className="tile" style={style}>
      {inner}
    </div>
  );
}

function DisciplinasColoridas({ subjects }) {
  return (
    <>
      <h3 className="section-title">Disciplinas</h3>
      <div className="tiles-grid">
        {subjects.map((s) => <Tile key={s.nome} s={s} />)}
      </div>
    </>
  );
}

export default function AlunoDisciplinas() {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);

  // atalho: pressionar "/" foca na busca
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // FILTRO da busca (tiles)
  const filteredSubjects = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return SUBJECTS;
    return SUBJECTS.filter(s =>
      s.nome.toLowerCase().includes(t) ||
      s.area.toLowerCase().includes(t)
    );
  }, [q]);

  // (exemplo) filtraria os cards detalhados também
  const itens = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return DISCIPLINAS_BASE;
    return DISCIPLINAS_BASE.filter(d =>
      d.nome.toLowerCase().includes(t) ||
      d.professor.toLowerCase().includes(t)
    );
  }, [q]);

  return (
    <div className="dashboard">
      <style>{CSS}</style>

      <aside className="sidebar">
        <div>
          <h1 className="logo">Escola+</h1>
          <nav className="nav">
            <a href="/Alunodiscip"><Home size={18}/> início</a>
            <a href="#"><ClipboardList size={18}/> Atividades</a>
            <a href="#"><BookOpenText size={18}/> Biblioteca</a>
            <a href="#"><BarChart3 size={18}/> Desempenho</a>
            <a href="/cartoes"><CreditCard size={18}/> Cartões</a>
            <a href="#"><Bot size={18}/> Agente IA</a>
          </nav>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="search-wrap">
            <Search className="search-icon" size={18}/>
            <input
              ref={inputRef}
              className="search"
              placeholder="Pesquisar disciplinas…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Pesquisar disciplinas"
            />
            <span className="kbd">/</span>
          </div>
        </header>

        <div className="content">
          <section className="hero">
            <h2>Bem-vinda, Italo Nunes</h2>
            <p>Uma plataforma educacional inclusiva e intuitiva, feita para simplificar a experiência de alunos, professores e gestores.</p>
          </section>

          <DisciplinasColoridas subjects={filteredSubjects} />

          {/* Cards detalhados (opcional) */}
          {/*
          <h3 className="section-title">Disciplinas (detalhadas)</h3>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16}}>
            {itens.map(d => <CardDisciplina key={d.id} d={d} />)}
          </div>
          */}
        </div>
      </main>
    </div>
  );
}
// src/Cartoes.jsx
import { useEffect, useMemo, useState } from "react";
import {
  Search, Plus, X, Home, ClipboardList, BookOpenText, BarChart3, CreditCard, Bot,
} from "lucide-react";

/* ====== PALETA POR MATÉRIA (cores dos cards) ====== */
const SUBJECT_COLORS = {
  "Biologia": "#64c151",
  "Física": "#3d8ae8",
  "Matemática": "#ef4444",         // vermelho
  "Química": "#5a7d37",
  "Literatura": "#ae41e2",
  "Línguas Estrangeiras": "#e997b7",
  "Português": "#820ffe",
  "Artes": "#e23b78",
  "Filosofia": "#475569",
  "Sociologia": "#329689",
  "Geografia": "#fadc05",
  "História": "#8b5e3c",
  "Ed. Física": "#c59a17",
};

/* (opcional) Assuntos por matéria para o select */
const SUBJECT_TOPICS = {
  "Biologia": ["Citologia", "Genética", "Ecologia", "Fisiologia"],
  "Física": ["Cinemática", "Dinâmica", "Eletricidade", "Ondas"],
  "Matemática": ["Álgebra", "Geometria", "Funções", "Prob/Estat"],
  "Química": ["Atomística", "Ligações", "Estequiometria", "Orgânica"],
  "Literatura": ["Romantismo", "Realismo", "Modernismo", "Contemporânea"],
  "Línguas Estrangeiras": ["Vocabulário", "Gramática", "Leitura", "Listening"],
  "Português": ["Sintaxe", "Morfologia", "Interpretação", "Redação"],
  "Artes": ["Linguagens", "Estilos", "História da Arte", "Análise"],
  "Filosofia": ["Ética", "Epistemologia", "Política", "Existencialismo"],
  "Sociologia": ["Cultura", "Estratificação", "Política", "Trabalho"],
  "Geografia": ["Física", "Humana", "Cartografia", "Brasil"],
  "História": ["Antiga", "Moderna", "Brasil Império", "República"],
  "Ed. Física": ["Anatomia", "Treinamento", "Esportes", "Saúde"],
};

/* ====== CSS ====== */
const CSS = `
:root{ --bg:#f8fafc; --text:#0f172a; --muted:#64748b; --card:#fff; --border:#e2e8f0; }
*{box-sizing:border-box} body{margin:0}
.dashboard{min-height:100vh;display:flex;background:var(--bg);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto}

/* Sidebar */
.sidebar{width:248px;background:#fff;border-right:1px solid var(--border);padding:16px;display:flex;flex-direction:column;gap:16px;position:sticky;top:0;height:100vh}
.logo{font-weight:800;font-size:20px}
.nav{display:flex;flex-direction:column}
.nav a{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;color:#1f2937;border:1px solid transparent;margin:8px 0;text-decoration:none}
.nav a:hover{background:#f1f5f9;border-color:#e2e8f0}
.icon{width:20px;height:20px}

/* Main / Topbar */
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.topbar{display:flex;align-items:center;gap:12px;padding:16px;border-bottom:1px solid var(--border);background:#fff}
.searchBox{flex:1;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--border);border-radius:12px;padding:10px 12px}
.topbar input{border:0;outline:0;background:transparent;width:100%;font-size:14px;color:var(--text)}

.content{padding:20px;max-width:1200px;margin:0 auto}
.header{display:flex;align-items:end;justify-content:space-between;gap:16px;margin:8px 0 18px}
.title{font-size:40px;line-height:1;font-weight:800;margin:0}
.subtitle{margin:4px 0 0;color:var(--muted)}

/* Botão criar */
.create{display:inline-flex;align-items:center;gap:10px;background:#111827;color:#fff;border:0;border-radius:12px;padding:10px 14px;font-weight:700;cursor:pointer}
.create:hover{filter:brightness(.95)}

/* Grid de cartões */
.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px}
@media (max-width:1100px){.grid{grid-template-columns:repeat(8,1fr)}}
@media (max-width:720px){.grid{grid-template-columns:repeat(4,1fr)}}

.card{grid-column:span 4;background:var(--card);border:1px solid var(--border);border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
.cardHeader{padding:12px 14px;color:#fff;display:flex;align-items:center;justify-content:space-between}
.cardTitle{margin:0;font-size:14px;font-weight:800}
.cardBody{padding:14px;color:#334155;font-size:14px;line-height:1.4}
.cardMeta{padding:10px 14px;display:flex;align-items:center;justify-content:space-between;color:#64748b;font-size:12px;border-top:1px solid var(--border)}
.tag{font-weight:700}
.cardActions{display:flex;gap:8px}
.btnIcon{background:transparent;border:0;color:#fff;opacity:.9;cursor:pointer}
.btnIcon:hover{opacity:1}

/* Modal */
.modalBackdrop{position:fixed;inset:0;background:rgba(2,6,23,.5);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.modal{width:min(720px,100%);background:#fff;border-radius:16px;border:1px solid var(--border);padding:16px}
.modalHead{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
.modalTitle{font-size:18px;font-weight:800;margin:0}
.close{background:#e5e7eb;border:0;border-radius:10px;padding:6px;cursor:pointer}
.formRow{display:flex;gap:10px;flex-wrap:wrap}
.select, .textarea{width:100%;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:14px;color:#0f172a;background:#fff}
.select{flex:1;min-width:200px}
.textarea{min-height:140px;resize:vertical}
.modalFoot{margin-top:12px;display:flex;justify-content:flex-end;gap:10px}
.btn{border:0;border-radius:12px;padding:10px 14px;font-weight:700;cursor:pointer}
.btn.cancel{background:#f3f4f6}
.btn.save{background:#111827;color:#fff}

/* Estado vazio */
.empty{border:2px dashed #e5e7eb;border-radius:16px;padding:28px;text-align:center;color:#94a3b8}
`;

/* ===== Helpers ===== */
const STORAGE_KEY = "cards_v1";
const makeId = () =>
  (typeof window !== "undefined" && window.crypto && window.crypto.randomUUID)
    ? window.crypto.randomUUID()
    : "id-" + Math.random().toString(36).slice(2, 10);

/* Texto branco/preto conforme contraste da cor do card (WCAG-ish) */
function contrastText(colorHex) {
  const hex = (colorHex || "#111827").replace("#", "");
  const r = parseInt(hex.slice(0,2),16) || 0;
  const g = parseInt(hex.slice(2,4),16) || 0;
  const b = parseInt(hex.slice(4,6),16) || 0;
  const y = 0.2126*r + 0.7152*g + 0.0722*b;
  return y > 160 ? "#0f172a" : "#ffffff";
}

export default function Cartoes() {
  const [query, setQuery] = useState("");
  const [cards, setCards] = useState([]);
  const [open, setOpen] = useState(false);

  // form state
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [text, setText] = useState("");

  /* Carrega do localStorage (robusto contra JSON inválido) */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      setCards(Array.isArray(parsed) ? parsed : []);
    } catch {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      setCards([]);
    }
  }, []);

  /* Filtro por busca */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter(c =>
      (c.subject || "").toLowerCase().includes(q) ||
      (c.topic || "").toLowerCase().includes(q) ||
      (c.text || "").toLowerCase().includes(q)
    );
  }, [cards, query]);

  function resetForm() { setSubject(""); setTopic(""); setText(""); }
  function onCreate() { resetForm(); setOpen(true); }

  /* Salva SEM submit/navegação — persiste antes de fechar o modal */
  function handleAddCard() {
    const s = subject?.trim();
    const t = (topic || "Geral").trim();
    const tx = text?.trim();
    if (!s || !tx) return;

    const newItem = {
      id: makeId(),
      subject: s,
      topic: t,
      text: tx,
      createdAt: new Date().toISOString(),
    };

    const newList = [newItem, ...cards];

    // Persiste e atualiza a UI imediatamente
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newList)); } catch {}
    setCards(newList);

    // Fecha e limpa
    setOpen(false);
    resetForm();
  }

  function onDelete(id) {
    const newList = cards.filter(c => c.id !== id);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newList)); } catch {}
    setCards(newList);
  }

  const subjects = useMemo(() => Object.keys(SUBJECT_COLORS), []);

  return (
    <div className="dashboard">
      <style>{CSS}</style>

      {/* Sidebar */}
      <aside className="sidebar" aria-label="Navegação lateral">
        <h1 className="logo">Escola+</h1>
        <nav className="nav">
          <a href="/Alunodiscip"><Home className="icon" /> <span>Início</span></a>
          <a href="/atividades"><ClipboardList className="icon" /> <span>Atividades</span></a>
          <a href="/biblioteca"><BookOpenText className="icon" /> <span>Biblioteca</span></a>
          <a href="/desempenho"><BarChart3 className="icon" /> <span>Desempenho</span></a>
          <a href="/cartoes"><CreditCard className="icon" /> <span>Cartões</span></a>
          <a href="/agente-ia"><Bot className="icon" /> <span>Agente IA</span></a>
        </nav>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="topbar">
          <div className="searchBox" role="search">
            <Search size={18} aria-hidden="true" />
            <input
              placeholder="Pesquisar cartões..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Pesquisar cartões"
            />
          </div>
          <button className="create" onClick={onCreate} aria-haspopup="dialog">
            <Plus size={18} /> Novo Cartão
          </button>
        </header>

        <div className="content">
          <div className="header">
            <div>
              <h1 className="title">CARTÕES</h1>
              <p className="subtitle">Faça anotações rápidas por matéria. A cor do cabeçalho segue a disciplina.</p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">Nenhum cartão ainda. Clique em <b>Novo Cartão</b> para criar sua primeira anotação.</div>
          ) : (
            <div className="grid" aria-live="polite">
              {filtered.map(card => {
                const color = SUBJECT_COLORS[card.subject] || "#111827";
                const txt = contrastText(color);
                return (
                  <article key={card.id} className="card" aria-label={`Cartão de ${card.subject}`}>
                    <header className="cardHeader" style={{ background: color, color: txt }}>
                      <h3 className="cardTitle">
                        {card.subject}{card.topic ? ` · ${card.topic}` : ""}
                      </h3>
                      <div className="cardActions">
                        <button className="btnIcon" title="Remover" onClick={() => onDelete(card.id)}>
                          <X size={18} color={txt} />
                        </button>
                      </div>
                    </header>
                    <div className="cardBody">{card.text}</div>
                    <div className="cardMeta">
                      <span className="tag">{new Date(card.createdAt).toLocaleString()}</span>
                      <span>{card.text.length} caract.</span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Modal novo cartão */}
      {open && (
        <div className="modalBackdrop" role="dialog" aria-modal="true" aria-label="Novo Cartão">
          <div className="modal">
            <div className="modalHead">
              <h2 className="modalTitle">Novo Cartão</h2>
              <button className="close" onClick={() => setOpen(false)} aria-label="Fechar">
                <X size={16} />
              </button>
            </div>

            {/* Sem <form> para não haver navegação/submit */}
            <div className="formRow">
              <select
                className="select"
                value={subject}
                onChange={(e) => { setSubject(e.target.value); setTopic(""); }}
                aria-label="Escolha a matéria"
                required
              >
                <option value="">Escolha a matéria</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>

              <select
                className="select"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                aria-label="Escolha um assunto"
                disabled={!subject}
              >
                <option value="">Escolha um assunto</option>
                {(SUBJECT_TOPICS[subject] || []).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div style={{marginTop:10}}>
              <textarea
                className="textarea"
                placeholder="Escreva seu resumo aqui"
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Texto do cartão"
                required
              />
            </div>

            <div className="modalFoot">
              <button type="button" className="btn cancel" onClick={() => setOpen(false)}>cancelar</button>
              <button
                type="button"
                className="btn save"
                onClick={handleAddCard}
                disabled={!subject || !text.trim()}
              >
                adicionar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
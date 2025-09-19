// src/Filosofia.jsx
import { useMemo, useState } from "react";
import {
  // topo/ícones gerais
  Search,
  
  Home,
  ClipboardList,
  BookOpenText,
  BarChart3,
  CreditCard,
  Bot,

  // ícones usados nos grupos de filosofia
  Landmark,
  Scale,
  Brain,
  ScrollText,
  Quote,
  Globe,
  Compass,
  BookOpen,
} from "lucide-react";

/* ===== CSS EMBUTIDO (estilo da página + sidebar) ===== */
const CSS = `
:root{
  --bg:#f8fafc;
  --text:#0f172a;
  --muted:#64748b;
  --card:#ffffff;
  --border:#e2e8f0;
  --primary:#475569;        /* CINZA - Filosofia (slate-600) */
  --primary-strong:#334155; /* CINZA mais escuro (slate-700) */
  --pill:#eef2f7;           /* tom claro alinhado ao cinza */
}
*{box-sizing:border-box}
body{margin:0}
a{color:inherit;text-decoration:none}

/* ===== Layout geral ===== */
.dashboard{min-height:100vh;display:flex;background:var(--bg);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto}

/* ===== Sidebar (igual ao print) ===== */
.sidebar{
  width:248px;background:#fff;border-right:1px solid var(--border);
  padding:16px;display:flex;flex-direction:column;gap:16px;position:sticky;top:0;height:100vh
}
.logo{font-weight:800;font-size:20px;margin:4px 0 8px}
.nav{display:flex;flex-direction:column}
.nav a{
  display:flex;align-items:center;gap:12px;
  padding:10px 12px;border-radius:12px;color:#1f2937;
  text-decoration:none;border:1px solid transparent;
  margin:8px 0;
}
.nav a:hover{background:#f1f5f9;border-color:#e2e8f0}
.icon{width:20px;height:20px}

/* ===== Main / Topbar ===== */
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.topbar{
  display:flex;align-items:center;gap:12px;padding:16px;border-bottom:1px solid var(--border);background:#fff;
}
.topbar .searchBox{
  flex:1;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--border);
  border-radius:12px;padding:10px 12px
}
.topbar input{border:0;outline:0;background:transparent;width:100%;font-size:14px;color:var(--text)}

/* ===== Conteúdo ===== */
.content{padding:20px;max-width:1200px;margin:0 auto}

/* Banner/hero */
.header{
  background: linear-gradient(110deg, var(--primary) 0%, #7c3aed 100%);
  color:#fff;border-radius:20px;padding:28px 32px;margin:8px 0 24px;
  display:flex;align-items:center;justify-content:space-between;gap:24px;
}
.headerTitle{font-size:40px;line-height:1;font-weight:800;margin:0}
.headerSubtitle{margin:8px 0 0;opacity:.95;font-weight:500}

/* Seções e cards */
.section{margin:18px 0}
.sectionHead{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:16px;flex-wrap:wrap}
.sectionTitle{font-size:28px;font-weight:800;margin:0;display:flex;align-items:center;gap:10px}
.sectionDesc{color:var(--muted);font-size:14px;margin:2px 0 0}
.counter{color:var(--muted);font-weight:600;font-size:14px}

.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px}
@media (max-width: 1100px){ .grid{grid-template-columns:repeat(8,1fr)} }
@media (max-width: 720px){ .grid{grid-template-columns:repeat(4,1fr)} }

.card{
  grid-column: span 4; background:var(--card);border:1px solid var(--border);
  border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px;
  transition:transform .15s ease, box-shadow .15s ease, border-color .15s ease; position:relative;
}
.card:hover{ transform:translateY(-3px); box-shadow:0 10px 30px rgba(2,6,23,.07); border-color:#d6e3f0 }
.cardHeader{display:flex;align-items:center;justify-content:space-between;gap:12px}
.cardTitle{font-size:18px;font-weight:800;margin:0}
.cardMeta{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:13px;flex-wrap:wrap}
.cardDesc{color:#334155;font-size:14px;line-height:1.35;margin:2px 0 0}

/* Pills de status */
.st{padding:4px 8px;border-radius:999px;font-weight:700;font-size:12px;display:inline-flex;align-items:center;gap:6px;border:1px solid transparent;white-space:nowrap}
.st--dev{background:#eef6ff;border-color:#bfdbfe;color:#1e3a8a}       /* Em desenvolvimento */
.st--entregue{background:#e8f7ee;border-color:#bde9ca;color:#14532d}  /* Entregue */
`;

/* ===== Dados dos tópicos (FILOSOFIA) ===== */
const GROUPS = [
  {
    id: "intro",
    icon: <BookOpenText size={22} />,
    title: "Introdução à Filosofia",
    desc: "Origens, métodos e campos de estudo da Filosofia.",
    items: [
      { title: "O que é Filosofia?", desc: "Definições, atitude filosófica e áreas centrais.", aulas: 4 },
      { title: "Pré-Socráticos", desc: "De Tales a Demócrito: natureza e arché.", aulas: 5 },
      { title: "Socráticos", desc: "Sócrates, Platão e Aristóteles: ética, política e metafísica.", aulas: 6 },
      { title: "Método Filosófico", desc: "Argumentação, análise conceitual e diálogo.", aulas: 3 },
    ],
  },
  {
    id: "logica",
    icon: <ScrollText size={22} />,
    title: "Lógica e Argumentação",
    desc: "Ferramentas para pensar com clareza e evitar falácias.",
    items: [
      { title: "Proposições e Inferência", desc: "Validade, solidez e formas de argumento.", aulas: 4 },
      { title: "Lógica Proposicional", desc: "Tabelas-verdade, conectivos e equivalências.", aulas: 5 },
      { title: "Lógica de Predicados", desc: "Quantificadores, domínios e inferências.", aulas: 5 },
      { title: "Falácias Comuns", desc: "Ad hominem, petição de princípio, falsa causa e outras.", aulas: 3 },
      { title: "Argumentação Ética", desc: "Como avaliar argumentos morais.", aulas: 3 },
    ],
  },
  {
    id: "etica",
    icon: <Scale size={22} />,
    title: "Ética",
    desc: "Teorias normativas e aplicações contemporâneas.",
    items: [
      { title: "Virtudes e Eudaimonia", desc: "Ética das virtudes (Aristóteles).", aulas: 3 },
      { title: "Deontologia", desc: "Kant: imperativo categórico e dignidade.", aulas: 4 },
      { title: "Utilitarismo", desc: "Bentham, Mill e consequências.", aulas: 4 },
      { title: "Ética Aplicada", desc: "Bioética, ética ambiental e tecnologia.", aulas: 4 },
      { title: "Metaética", desc: "Realismo, emotivismo e relativismo.", aulas: 3 },
    ],
  },
  {
    id: "epistemologia",
    icon: <Brain size={22} />,
    title: "Epistemologia",
    desc: "Conhecimento, crença e justificação.",
    items: [
      { title: "Conceito de Conhecimento", desc: "Crença verdadeira justificada e críticas.", aulas: 3 },
      { title: "Racionalismo vs. Empirismo", desc: "Descartes/Leibniz vs. Locke/Hume.", aulas: 4 },
      { title: "Ceticismo", desc: "Desafios ao conhecimento e respostas.", aulas: 3 },
      { title: "Ciência e Justificação", desc: "Indução, falsificacionismo e paradigmas.", aulas: 4 },
    ],
  },
  {
    id: "metafisica",
    icon: <Landmark size={22} />,
    title: "Metafísica",
    desc: "Realidade, causalidade, tempo e identidade.",
    items: [
      { title: "Ontologia", desc: "O que existe? Substâncias, propriedades, universais.", aulas: 4 },
      { title: "Causalidade e Leis", desc: "Hume, regularidade e disposições.", aulas: 3 },
      { title: "Tempo e Espaço", desc: "A, B, relatividade e persistência no tempo.", aulas: 4 },
      { title: "Livre-arbítrio", desc: "Determinismo, compatibilismo e libertarianismo.", aulas: 3 },
    ],
  },
  {
    id: "historia",
    icon: <BookOpen size={22} />,
    title: "História da Filosofia",
    desc: "Percursos do pensamento de Antiga à Contemporânea.",
    items: [
      { title: "Filosofia Medieval", desc: "Agostinho, Tomás e síntese fé-razão.", aulas: 4 },
      { title: "Filosofia Moderna", desc: "Racionalistas, empiristas e Iluminismo.", aulas: 5 },
      { title: "Filosofia Contemporânea", desc: "Fenomenologia, analítica e crítica social.", aulas: 5 },
      { title: "Existencialismo", desc: "Kierkegaard, Nietzsche, Sartre e liberdade.", aulas: 4 },
    ],
  },
  {
    id: "politica",
    icon: <Globe size={22} />,
    title: "Filosofia Política",
    desc: "Justiça, Estado e legitimidade do poder.",
    items: [
      { title: "Contrato Social", desc: "Hobbes, Locke e Rousseau.", aulas: 4 },
      { title: "Liberalismo e Igualdade", desc: "Mill, Rawls e críticas comunitaristas.", aulas: 4 },
      { title: "Marxismo", desc: "Alienação, ideologia e materialismo histórico.", aulas: 4 },
      { title: "Democracia e Direitos", desc: "Participação, deliberação e direitos humanos.", aulas: 4 },
    ],
  },
  {
    id: "linguagem_estetica",
    icon: <Quote size={22} />,
    title: "Linguagem e Estética",
    desc: "Sentido, referência, arte e experiência estética.",
    items: [
      { title: "Filosofia da Linguagem", desc: "Frege, Russell, Wittgenstein.", aulas: 4 },
      { title: "Pragmática e Atos de Fala", desc: "Austin, Searle e usos da linguagem.", aulas: 3 },
      { title: "Estética", desc: "Belo, gosto e juízos estéticos.", aulas: 3 },
      { title: "Hermenêutica", desc: "Interpretação, texto e contexto.", aulas: 3 },
    ],
  },
  {
    id: "mente_ciencia",
    icon: <Compass size={22} />,
    title: "Mente e Ciência",
    desc: "Consciência, identidade pessoal e método científico.",
    items: [
      { title: "Filosofia da Mente", desc: "Dualismo, fisicalismo e funcionalismo.", aulas: 4 },
      { title: "Identidade Pessoal", desc: "Memória, continuidade e pessoa.", aulas: 3 },
      { title: "Filosofia da Ciência", desc: "Popper, Kuhn e explicações científicas.", aulas: 4 },
    ],
  },
];

/* ===== Status helpers ===== */
const STATUS_OPTIONS = ["Em desenvolvimento", "Entregue"];

/* id estável por item (para montar o mapa) */
const makeItemId = (groupId, title) => `${groupId}|${title}`;

/* mapa de status padrão alternando entre 'Entregue' e 'Em desenvolvimento' */
const generateDefaultStatusMap = () => {
  const ciclo = ["Entregue", "Em desenvolvimento"];
  const map = {};
  GROUPS.forEach((g) => {
    g.items.forEach((it, idx) => {
      const id = makeItemId(g.id, it.title);
      map[id] = ciclo[idx % ciclo.length];
    });
  });
  return map;
};

export default function Filosofia() {
  const [q, setQ] = useState("");

  /* status fixos (sem alteração via UI) */
  const statusMap = useMemo(() => generateDefaultStatusMap(), []);

  const groups = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return GROUPS;
    return GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((it) => {
        const st = statusMap[makeItemId(g.id, it.title)] || "Em desenvolvimento";
        return (
          it.title.toLowerCase().includes(query) ||
          it.desc.toLowerCase().includes(query) ||
          g.title.toLowerCase().includes(query) ||
          st.toLowerCase().includes(query)
        );
      }),
    })).filter((g) => g.items.length > 0);
  }, [q, statusMap]);

  /* contadores por seção */
  const getSectionCounts = (group) => {
    const total = group.items.length;
    const done = group.items.filter(
      (it) => (statusMap[makeItemId(group.id, it.title)] || "Em desenvolvimento") === "Entregue"
    ).length;
    return { done, total };
  };

  return (
    <div className="dashboard">
      <style>{CSS}</style>

      {/* ===== Sidebar ===== */}
      <aside className="sidebar">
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

      {/* ===== Main ===== */}
      <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <div className="searchBox">
            <Search size={18} />
            <input
              placeholder="Pesquisar tópicos de Filosofia (ex.: 'Entregue', 'Ética'...)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </header>

        <div className="content">
          {/* Banner da disciplina */}
          <div className="header">
            <div>
              <h1 className="headerTitle">Filosofia</h1>
              <p className="headerSubtitle">
                Uma coleção organizada por tópicos — estude do básico ao avançado em um só lugar.
              </p>
            </div>
          </div>

          {/* Todas as seções */}
          {groups.map((group) => {
            const { done, total } = getSectionCounts(group);
            return (
              <Section
                key={group.id}
                group={group}
                statusMap={statusMap}
                counterLabel={`${done} entregue(s) de ${total}`}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

/* ===== Componentes auxiliares ===== */
function Section({ group, statusMap, counterLabel }) {
  return (
    <div className="section">
      <div className="sectionHead">
        <div>
          <h2 className="sectionTitle">
            {group.icon} {group.title}
          </h2>
          <p className="sectionDesc">{group.desc}</p>
        </div>
        <div className="counter">{counterLabel}</div>
      </div>
      <div className="grid">
        {group.items.map((it, i) => (
          <Card
            key={`${group.id}-${i}`}
            groupId={group.id}
            item={it}
            status={statusMap[makeItemId(group.id, it.title)] || "Em desenvolvimento"}
          />
        ))}
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const cls = status === "Entregue" ? "st st--entregue" : "st st--dev";
  return <span className={cls}>{status}</span>;
}

function Card({ item, groupId, status }) {
  return (
    <div className="card">
      <div className="cardHeader">
        <h3 className="cardTitle">{item.title}</h3>
        {/* ÚNICA pílula de status */}
        <StatusPill status={status} />
      </div>

      <p className="cardDesc">{item.desc}</p>

      <div className="cardMeta">
        <BookOpenText size={14} /> Conteúdo • {item.aulas} aula(s)
      </div>
    </div>
  );
}
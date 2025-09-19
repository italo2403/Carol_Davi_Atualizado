// src/Matematica.jsx
import { useMemo, useState } from "react";
import {
  Search,
  Home,
  ClipboardList,
  BookOpenText,
  BarChart3,
  CreditCard,
  Bot,
  Calculator,
  Ruler,
  Square,
  Shapes,
  LineChart,
} from "lucide-react";

/* ===== CSS EMBUTIDO (estilo da página + sidebar) ===== */
const CSS = `
:root{
  --bg:#f8fafc;
  --text:#0f172a;
  --muted:#64748b;
  --card:#ffffff;
  --border:#e2e8f0;
  --primary:#ef4444;       /* VERMELHO - Matemática */
  --primary-strong:#b91c1c;/* Vermelho escuro */
  --pill:#fee2e2;          /* Vermelho claro */
}
*{box-sizing:border-box}
body{margin:0}
a{color:inherit;text-decoration:none}

/* ===== Layout geral ===== */
.dashboard{min-height:100vh;display:flex;background:var(--bg);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto}

/* ===== Sidebar ===== */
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
.st--dev{background:#eef6ff;border-color:#bfdbfe;color:#1e3a8a}
.st--entregue{background:#e8f7ee;border-color:#bde9ca;color:#14532d}
`;

/* ===== Dados dos tópicos (MATEMÁTICA) ===== */
const GROUPS = [
  {
    id: "intro",
    icon: <Calculator size={22} />,
    title: "Conceitos Introdutórios",
    desc: "Revisão de operações, propriedades e linguagem matemática.",
    items: [
      { title: "Conjuntos e Operações", desc: "Notação, subconjuntos, operações e diagramas.", aulas: 4 },
      { title: "Propriedades dos Números", desc: "Comutatividade, associatividade, distributividade.", aulas: 3 },
      { title: "Potenciação e Radiciação", desc: "Regras, simplificações e aplicações.", aulas: 4 },
      { title: "Notação Científica e Ordens de Grandeza", desc: "Escalas e estimativas.", aulas: 3 },
    ],
  },
  {
    id: "algebra",
    icon: <Square size={22} />,
    title: "Aritmética e Álgebra",
    desc: "Equações, inequações e polinômios.",
    items: [
      { title: "Equações e Inequações do 1º Grau", desc: "Resolução e problemas.", aulas: 4 },
      { title: "Equações do 2º Grau", desc: "Fórmula de Bhaskara e relações.", aulas: 4 },
      { title: "Sistemas Lineares", desc: "Métodos de resolução e interpretação.", aulas: 4 },
      { title: "Polinômios", desc: "Operações, fatoração e raízes.", aulas: 5 },
      { title: "Funções Polinomiais Básicas", desc: "Crescimento, gráficos e zeros.", aulas: 4 },
    ],
  },
  {
    id: "funcoes",
    icon: <LineChart size={22} />,
    title: "Funções",
    desc: "Tipos, propriedades e aplicações.",
    items: [
      { title: "Função Afim", desc: "Coeficientes, gráficos e variações.", aulas: 3 },
      { title: "Função Quadrática", desc: "Vértice, concavidade e raízes.", aulas: 4 },
      { title: "Funções Exponencial e Logarítmica", desc: "Crescimento e decaimento.", aulas: 5 },
      { title: "Modelagem com Funções", desc: "Ajuste e interpretação de parâmetros.", aulas: 3 },
    ],
  },
  {
    id: "geometria",
    icon: <Ruler size={22} />,
    title: "Geometria Plana e Espacial",
    desc: "Figuras, perímetros, áreas e volumes.",
    items: [
      { title: "Triângulos e Polígonos", desc: "Ângulos, congruência e semelhança.", aulas: 4 },
      { title: "Circunferência e Círculo", desc: "Arcos, setores e relações métricas.", aulas: 3 },
      { title: "Área e Perímetro", desc: "Formulários e problemas típicos.", aulas: 4 },
      { title: "Geometria Espacial", desc: "Prismas, cilindros, cones e esferas.", aulas: 4 },
    ],
  },
  {
    id: "trigonometria",
    icon: <Shapes size={22} />,
    title: "Trigonometria",
    desc: "Razões trigonométricas, identidades e aplicações.",
    items: [
      { title: "Razões no Triângulo Retângulo", desc: "Seno, cosseno e tangente.", aulas: 3 },
      { title: "Círculo Trigonométrico", desc: "Medidas em radianos e arcos notáveis.", aulas: 3 },
      { title: "Identidades e Equações Trigonométricas", desc: "Transformações e soluções.", aulas: 4 },
      { title: "Aplicações", desc: "Modelos periódicos e problemas reais.", aulas: 3 },
    ],
  },
  {
    id: "prob_estat",
    icon: <BarChart3 size={22} />,
    title: "Probabilidade e Estatística",
    desc: "Análise de dados, distribuições e contagem.",
    items: [
      { title: "Contagem e Princípios", desc: "Regra do produto, arranjos e combinações.", aulas: 4 },
      { title: "Probabilidade", desc: "Eventos, independência e teoremas básicos.", aulas: 4 },
      { title: "Estatística Descritiva", desc: "Média, mediana, desvio-padrão e gráficos.", aulas: 4 },
      { title: "Distribuições", desc: "Binomial, normal e aplicações.", aulas: 4 },
    ],
  },
  {
    id: "calculo",
    icon: <LineChart size={22} />,
    title: "Cálculo Diferencial e Integral",
    desc: "Limites, derivadas, integrais e aplicações.",
    items: [
      { title: "Limites e Continuidade", desc: "Propriedades e técnicas.", aulas: 4 },
      { title: "Derivadas", desc: "Regras, interpretação e otimização.", aulas: 5 },
      { title: "Integrais", desc: "Indefinidas, definidas e áreas.", aulas: 5 },
      { title: "EDOs Básicas", desc: "Modelos elementares e soluções simples.", aulas: 3 },
    ],
  },
  {
    id: "analitica",
    icon: <Square size={22} />,
    title: "Geometria Analítica",
    desc: "Reta, circunferência, cônicas e vetores.",
    items: [
      { title: "Plano Cartesiano e Vetores", desc: "Operações e produto escalar.", aulas: 3 },
      { title: "Reta", desc: "Equações e distâncias.", aulas: 3 },
      { title: "Circunferência e Cônicas", desc: "Parábola, elipse e hipérbole.", aulas: 4 },
    ],
  },
  {
    id: "sequencias",
    icon: <Calculator size={22} />,
    title: "Sequências e Séries",
    desc: "PA, PG e noções de séries.",
    items: [
      { title: "Progressões Aritméticas (PA)", desc: "Termo geral e soma.", aulas: 3 },
      { title: "Progressões Geométricas (PG)", desc: "Termo geral e soma.", aulas: 3 },
      { title: "Noções de Séries", desc: "Séries geométricas e aplicações.", aulas: 3 },
    ],
  },
  {
    id: "teoria_numeros",
    icon: <Calculator size={22} />,
    title: "Combinatória e Teoria dos Números",
    desc: "Divisibilidade, congruências e problemas clássicos.",
    items: [
      { title: "Divisibilidade e Primos", desc: "MDC, MMC e fundamental aritmética.", aulas: 3 },
      { title: "Congruências", desc: "Aritmética modular básica.", aulas: 3 },
      { title: "Problemas de Contagem", desc: "Pigeonhole, princípios e truques.", aulas: 3 },
    ],
  },
];

/* ===== Status helpers ===== */
const STATUS_OPTIONS = ["Em desenvolvimento", "Entregue"];
const makeItemId = (groupId, title) => `${groupId}|${title}`;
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

export default function Matematica() {
  const [q, setQ] = useState("");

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
        <header className="topbar">
          <div className="searchBox">
            <Search size={18} />
            <input
              placeholder="Pesquisar tópicos de Matemática (ex.: 'Entregue', 'Funções'...)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </header>

        <div className="content">
          <div className="header">
            <div>
              <h1 className="headerTitle">Matemática</h1>
              <p className="headerSubtitle">
                Uma coleção organizada por tópicos — estude do básico ao avançado em um só lugar.
              </p>
            </div>
          </div>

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
        <StatusPill status={status} />
      </div>

      <p className="cardDesc">{item.desc}</p>

      <div className="cardMeta">
        <BookOpenText size={14} /> Conteúdo • {item.aulas} aula(s)
      </div>
    </div>
  );
}
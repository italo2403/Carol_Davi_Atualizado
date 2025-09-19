import React, { useMemo } from "react";
import {
  PieChart, Pie, Cell, Legend,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Home, ClipboardList, BookOpenText, BarChart3, CreditCard, Bot,
  CheckCircle
} from "lucide-react";

/* ====== CORES (as mesmas que você definiu) ====== */
const COLORS = {
  biologia:  "#54c257ff",
  fisica:    "#1E88E5",
  matematica:"#fa3939ff",
  quimica:   "#336615d2",
  literatura:"#b43fdeff",
  linguas:   "#d41ea6ff",   // línguas-estrangeiras
  portugues: "#8504fdff",
  artes:     "#EC407A",
  filosofia: "#455A64",
  sociologia:"#009688",
  geografia: "#ffdd00ff",
  historia:  "#7f5244ff",
  ed_fisica: "#ce9a2aff",
};

/* ====== DADOS ====== */
const MATERIAS = [
  { key: "portugues", label: "Língua Portuguesa", short: "Port",  value: 10, nota: 7.2 },
  { key: "matematica",label: "Matemática",         short: "Mat",   value: 11, nota: 7.6 },
  { key: "biologia",  label: "Biologia",           short: "Bio",   value: 9,  nota: 8.1 },
  { key: "fisica",    label: "Física",             short: "Fís",   value: 8,  nota: 7.0 },
  { key: "quimica",   label: "Química",            short: "Quím",  value: 8,  nota: 6.8 },
  { key: "literatura",label: "Literatura",         short: "Lit",   value: 7,  nota: 7.7 },
  { key: "linguas",   label: "Línguas Estrangeiras",short:"Ling",  value: 7,  nota: 7.3 },
  { key: "artes",     label: "Artes",              short: "Art",   value: 6,  nota: 8.5 },
  { key: "filosofia", label: "Filosofia",          short: "Filo",  value: 5,  nota: 7.1 },
  { key: "sociologia",label: "Sociologia",         short: "Soc",   value: 5,  nota: 7.4 },
  { key: "geografia", label: "Geografia",          short: "Geo",   value: 8,  nota: 6.3 },
  { key: "historia",  label: "História",           short: "Hist",  value: 7,  nota: 5.9 },
  { key: "ed_fisica", label: "Ed. Física",         short: "EdF",   value: 9,  nota: 8.9 },
];

const pizzaData  = MATERIAS.map(m => ({ name: m.label, value: m.value, key: m.key }));
const barrasData = MATERIAS.map(m => ({ materia: m.short, nota: m.nota, key: m.key }));

const MEDIA_GERAL = MATERIAS.reduce((acc, m) => acc + m.nota, 0) / MATERIAS.length;
const MAIOR = MATERIAS.reduce((a, b) => (a.nota >= b.nota ? a : b));
const MENOR = MATERIAS.reduce((a, b) => (a.nota <= b.nota ? a : b));
const STATUS_META = { texto: MEDIA_GERAL >= 7 ? "Acima da Meta" : "Abaixo da Meta", cor: MEDIA_GERAL >= 7 ? "#16a34a" : "#dc2626" };
const PROGRESSO = 60;

/* ====== CSS do layout (sidebar) + desempenho ====== */
const CSS = `
:root{ --bg:#f8fafc; --text:#0f172a; --muted:#64748b; --card:#fff; --border:#e2e8f0; }
*{box-sizing:border-box} body{margin:0}
.dashboard{min-height:100vh;display:flex;background:var(--bg);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto}

/* Sidebar */
.sidebar{width:256px;display:flex;flex-direction:column;justify-content:flex-start;background:#fff;border-right:1px solid var(--border);padding:16px;position:sticky;top:0;height:100vh}
.logo{font-weight:700;font-size:18px;margin:8px 0 16px}
.nav{display:flex;flex-direction:column;gap:6px}
.nav a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;color:#334155;text-decoration:none}
.nav a:hover{background:#f1f5f9}

/* Main */
.main{flex:1;display:flex;flex-direction:column;min-height:100vh}
.content{padding:24px}

/* Blocos do desempenho */
.caixa{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;box-shadow:0 4px 12px rgba(15,23,42,.05)}
.titulo{font-size:32px;font-weight:900;letter-spacing:.4px;margin:4px 0 16px}
.grid{display:grid;grid-template-columns:1fr;gap:16px}
@media(min-width:900px){ .grid-2{grid-template-columns:1fr 1fr} .grid-3{grid-template-columns:1fr 1fr 1fr} }
.subtitulo{font-weight:800;margin-bottom:10px;font-size:18px}
.kpi{display:flex;align-items:center;justify-content:center;height:120px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0}
.kpi strong{font-size:44px}
.status{display:flex;align-items:center;gap:10px;height:120px;border:1px solid #e2e8f0;border-radius:12px;padding:14px}
.barra-wrap{height:120px;border:1px solid #e2e8f0;border-radius:12px;padding:14px;display:flex;flex-direction:column;justify-content:center}
.barra{width:100%;height:12px;border-radius:999px;background:#e5e7eb;overflow:hidden}
.barra>span{display:block;height:100%;border-radius:999px;background:#60a5fa}
.linha{border:1px solid #e2e8f0;border-radius:12px;padding:14px}
.legenda{color:#64748b;font-size:14px}
`;

/* ========= COMPONENTES SOLICITADOS (Sidebar + NavItem) ========= */
function NavItem({ href, icon: Icon, label }) {
  return (
    <a href={href} className="nav-item" style={{ textDecoration: "none" }} >
      <span className="navlink" style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "10px 12px", borderRadius: 12, color: "#334155"
      }}>
        <Icon size={18} />
        <span style={{ textTransform: "capitalize" }}>{label}</span>
      </span>
    </a>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <h1 className="logo">Escola+</h1>
      <nav className="nav">
        <NavItem href="/inicio"        icon={Home}          label="início" />
        <NavItem href="/atividades"    icon={ClipboardList} label="Atividades" />
        <NavItem href="/biblioteca"    icon={BookOpenText}  label="Biblioteca" />
        <NavItem href="/desempenho"    icon={BarChart3}     label="Desempenho" />
        <NavItem href="/cartoes"       icon={CreditCard}    label="Cartões" />
        <NavItem href="/agente-ia"     icon={Bot}           label="Agente IA" />
      </nav>
    </aside>
  );
}

/* ========= PÁGINA ========= */
export default function DesempenhoPage() {
  const legendFormatter = useMemo(() => (value) => value, []);

  return (
    <div className="dashboard">
      <style>{CSS}</style>

      <Sidebar />

      <main className="main">
        <div className="content">
          <div className="titulo">DESEMPENHO</div>

          {/* Primeira linha: Pizza e Barras */}
          <div className="grid grid-2">
            <div className="caixa">
              <div className="subtitulo">Desempenho por Matéria</div>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pizzaData}
                      dataKey="value"
                      nameKey="name"
                      cx="40%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={90}
                      paddingAngle={1}
                    >
                      {pizzaData.map((entry, i) => (
                        <Cell key={i} fill={COLORS[entry.key]} />
                      ))}
                    </Pie>
                    <Legend
                      layout="vertical"
                      align="right"
                      verticalAlign="middle"
                      iconType="circle"
                      formatter={legendFormatter}
                      wrapperStyle={{ maxHeight: 260, overflow: "auto" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="caixa">
              <div className="subtitulo">Nota Média por Matéria</div>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barrasData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <XAxis dataKey="materia" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Bar dataKey="nota" radius={[6, 6, 0, 0]}>
                      {barrasData.map((e, i) => (
                        <Cell key={i} fill={COLORS[e.key]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Segunda linha: 3 cards (média, status, progresso) */}
          <div className="grid grid-3" style={{ marginTop: 16 }}>
            <div className="kpi">
              <div style={{ textAlign: "center" }}>
                <div className="legenda">Média Geral</div>
                <strong>{MEDIA_GERAL.toFixed(1)}</strong>
              </div>
            </div>

            <div className="status caixa" style={{ border: "none" }}>
              <CheckCircle size={22} color={STATUS_META.cor} />
              <div style={{ color: STATUS_META.cor, fontWeight: 800 }}>{STATUS_META.texto}</div>
            </div>

            <div className="barra-wrap">
              <div style={{ fontWeight: 800, marginBottom: 8 }}>Progresso da Conclusão</div>
              <div className="barra">
                <span style={{ width: `${PROGRESSO}%` }} />
              </div>
              <div style={{ marginTop: 8, textAlign: "right" }} className="legenda">
                {PROGRESSO}%
              </div>
            </div>
          </div>

          {/* Terceira linha: Destaques */}
          <div className="grid" style={{ marginTop: 16 }}>
            <div className="linha">
              <div className="legenda">Matéria em Destaque</div>
              <div style={{ color: COLORS[MAIOR.key], fontWeight: 800 }}>{MAIOR.label}</div>
            </div>
            <div className="linha">
              <div className="legenda">Ponto de Atenção</div>
              <div style={{ color: COLORS[MENOR.key], fontWeight: 800 }}>{MENOR.label}</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

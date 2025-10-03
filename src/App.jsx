// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

// Páginas de autenticação
import LoginPage from "./Login.jsx";
import CreateAccountPage from "./CreateAccountPage.jsx";
import RecoverPasswordPage from "./RecoverPasswordPage.jsx";

// Páginas do aluno
import Alunodiscip from "./Alunodiscip.jsx";
import SubjectTopicsPage from "./SubjectTopicsPages.jsx"; // arquivo está no plural
import Materiais from "./Materiais.jsx";
import Avaliacoes from "./avaliacoes.jsx";
import Cronograma from "./cronograma.jsx";
import Cartoes from "./cartoes.jsx";
import Desempenho from "./desempenho.jsx";

// Disciplinas
import Biologia from "./biologia.jsx";
import Filosofia from "./filosofia.jsx";
import Matematica from "./matematica.jsx";
import Portugues from "./portugues.jsx";
import Historia from "./Historia.jsx"; // corrigido (H maiúsculo)

// Protótipos / admin
import CreateItemsPrototype from "./CreateItemsPrototype.jsx";


export default function App() {
  return (
    <Routes>
      {/* Redireciona raiz -> login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Autenticação */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/criar-conta" element={<CreateAccountPage policy="auto" />} />
      <Route
        path="/solicitar-acesso"
        element={<CreateAccountPage policy="solicitacao" />}
      />
      <Route path="/recuperar-senha" element={<RecoverPasswordPage />} />

      {/* Atalhos do aluno */}
      <Route path="/aluno" element={<Navigate to="/Alunodiscip" replace />} />
      <Route path="/Alunodiscip" element={<Alunodiscip />} />

      {/* Disciplinas */}
      <Route path="/biologia" element={<Biologia />} />
      <Route path="/filosofia" element={<Filosofia />} />
      <Route path="/matematica" element={<Matematica />} />
      <Route path="/portugues" element={<Portugues />} />
      <Route path="/historia" element={<Historia />} />
      <Route path="/cartoes" element={<Cartoes />} />

      {/* Subpáginas de disciplinas */}
      <Route path="/aluno/disciplinas/:id" element={<SubjectTopicsPage />} />
      <Route
        path="/aluno/disciplinas/:id/materiais"
        element={<Materiais />}
      />
      <Route
        path="/aluno/disciplinas/:id/avaliacoes"
        element={<Avaliacoes />}
      />
      <Route
        path="/aluno/disciplinas/:id/cronograma"
        element={<Cronograma />}
      />

      {/* Protótipo do professor */}
      <Route path="/prof/itens" element={<CreateItemsPrototype />} />

      {/* Dashboard do professor/admin */}
      {/* <Route path="/prof/dashboard" element={<Educacional />} /> */}
      <Route path="/desempenho" element={<Desempenho />} />
console.log("App carregado");
      {/* 404 sempre por último */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

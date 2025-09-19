import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./Login.jsx";
import CreateAccountPage from "./CreateAccountPage.jsx";
import RecoverPasswordPage from "./RecoverPasswordPage.jsx";
import SubjectTopicsPage from "./SubjectTopicsPages.jsx";
import Materiais from "./Materiais.jsx";
import Avaliacoes from "./avaliacoes.jsx";
import Cronograma from "./cronograma.jsx";
import CreateItemsPrototype from "./CreateItemsPrototype.jsx";
import Educacional from "./Educacional.jsx";
import Alunodiscip from "./Alunodiscip";
import Desempenho from "./desempenho.jsx"; 
import Biologia from "./biologia.jsx";
import Filosofia from "./filosofia.jsx";
import Matematica from "./matematica.jsx";
import Portugues from "./portugues.jsx";
import Historia from "./historia.jsx";
import Cartoes from "./cartoes.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/criar-conta" element={<CreateAccountPage policy="auto" />} />
      <Route path="/solicitar-acesso" element={<CreateAccountPage policy="solicitacao" />} />
      <Route path="/recuperar-senha" element={<RecoverPasswordPage />} />

      {/* atalhos do aluno */}
      <Route path="/aluno" element={<Navigate to="/Alunodiscip" replace />} />
      <Route path="/Alunodiscip" element={<Alunodiscip />} />
       <Route path="/biologia" element={<Biologia/>} />
        <Route path="/filosofia" element={<Filosofia/>} />
        <Route path="/matematica" element={<Matematica/>} /> 
        <Route path="/portugues" element={<Portugues/>} />
        <Route path="/historia" element={<Historia/>} />
         <Route path="/cartoes" element={<Cartoes/>} />
      <Route path="/aluno/disciplinas/:id" element={<SubjectTopicsPage />} />
      <Route path="/aluno/disciplinas/:id/materiais" element={<Materiais />} />
      <Route path="/aluno/disciplinas/:id/avaliacoes" element={<Avaliacoes />} />
      <Route path="/aluno/disciplinas/:id/cronograma" element={<Cronograma />} />
      <Route path="/prof/itens" element={<CreateItemsPrototype/>} />
      {/* 404 sempre por último */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    {/* Rota dos Professores e adminstradores do sistema*/}
    <Route path="/prof/dashboard" element={<Educacional/>} />
  <Route path="/desempenho" element={<Desempenho/>} />
 
    </Routes>
  );
}

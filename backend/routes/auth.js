const express = require("express");
const router = express.Router();
const db = require("../db");

// rota de login
router.post("/login", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ error: "Preencha e-mail e senha" });
  }

  const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";
  db.query(sql, [email, senha], (err, results) => {
    if (err) return res.status(500).json({ error: "Erro interno do servidor" });
    if (results.length === 0) return res.status(401).json({ error: "Credenciais inválidas" });

    const user = results[0];

    let redirect = "/Alunodiscip";
    if (user.role === "professor") redirect = "/prof/dashboard";
    if (user.role === "gestor") redirect = "/desempenho";
    if (user.role === "admin") redirect = "/prof/dashboard";

    res.json({
      redirect,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        role: user.role,
      }
    });
  });
});

module.exports = router;

const db = require("../db");

const authController = {
  login: (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ message: "Preencha todos os campos!" });
    }

    db.query(
      "SELECT * FROM usuarios WHERE email = ? AND senha = ?",
      [email, senha],
      (err, results) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Erro no servidor." });
        }

        if (results.length === 0) {
          return res.status(401).json({ message: "Usuário ou senha inválidos." });
        }

        // Aqui você pode redirecionar baseado no "tipo" do usuário
       if (user.tipo === "aluno") {
  return res.json({ redirect: "/Alunodiscip" });
} else if (user.tipo === "professor") {
  return res.json({ redirect: "/prof/dashboard" });
} else if (user.tipo === "gestor") {
  return res.json({ redirect: "/desempenho" }); // 👈 ou outra página de admin
}
      }
    );
  }
};

module.exports = authController;

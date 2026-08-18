const express = require("express");
const app = express();
app.use(express.json());

let disciplinas = [];
let id = 1;

// GET /disciplinas -> listar todas
app.get("/disciplinas", (req, res) => {
  res.json(disciplinas);
});

// GET /disciplinas/:id -> buscar por id
app.get("/disciplinas/:id", (req, res) => {
  const disciplina = disciplinas.find(d => d.id == req.params.id);
  if (!disciplina) {
    return res.status(404).json({ erro: "Disciplina não encontrada" });
  }
  res.json(disciplina);
});

// POST /disciplinas -> adicionar nova disciplina
app.post("/disciplinas", (req, res) => {
  const { nome, professor, cargaHoraria } = req.body;
  if (!nome || !professor || !cargaHoraria) {
    return res.status(400).json({ erro: "Dados inválidos" });
  }
  const novaDisciplina = {
    id: id++,
    nome,
    professor,
    cargaHoraria
  };
  disciplinas.push(novaDisciplina);
  res.status(201).json(novaDisciplina);
});

// PUT /disciplinas/:id -> atualizar disciplina
app.put("/disciplinas/:id", (req, res) => {
  const disciplina = disciplinas.find(d => d.id == req.params.id);
  if (!disciplina) {
    return res.status(404).json({ erro: "Disciplina não encontrada" });
  }
  const { nome, professor, cargaHoraria } = req.body;
  if (nome) disciplina.nome = nome;
  if (professor) disciplina.professor = professor;
  if (cargaHoraria) disciplina.cargaHoraria = cargaHoraria;
  res.json(disciplina);
});

// DELETE /disciplinas/:id -> remover disciplina
app.delete("/disciplinas/:id", (req, res) => {
  const index = disciplinas.findIndex(d => d.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ erro: "Disciplina não encontrada" });
  }
  disciplinas.splice(index, 1);
  res.json({ mensagem: "Disciplina removida" });
});

const PORT = 3004;
app.listen(PORT, () => {
  console.log(`Servidor de disciplinas rodando na porta ${PORT}`);
});

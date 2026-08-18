const express = require("express");
const app = express();
app.use(express.json());

const filmes = [
  { id: 1, titulo: "A Origem", ano: 2010, nota: 10 },
  { id: 2, titulo: "A Familia do Futuro", ano: 2007, nota: 9 },
  { id: 3, titulo: "Homem-Aranha", ano: 2002, nota: 8 },
  { id: 4, titulo: "Interestelar", ano: 2014, nota: 10 },
  { id: 5, titulo: "Click", ano: 2006, nota: 9 }
];

// GET /filmes -> listar todos
app.get("/filmes", (req, res) => {
  res.json(filmes);
});

// GET /bem-avaliados -> nota >= 9
// (precisa vir antes de /filmes/:id para não ser confundido com um id)
app.get("/bem-avaliados", (req, res) => {
  const bemAvaliados = filmes.filter(f => f.nota >= 9);
  res.json(bemAvaliados);
});

// GET /filmes/ano/:ano -> buscar por ano
app.get("/filmes/ano/:ano", (req, res) => {
  const ano = Number(req.params.ano);
  const resultado = filmes.filter(f => f.ano === ano);
  if (resultado.length === 0) {
    return res.status(404).json({ erro: "Nenhum filme encontrado nesse ano" });
  }
  res.json(resultado);
});

// GET /filmes/:id -> buscar por id
app.get("/filmes/:id", (req, res) => {
  const filme = filmes.find(f => f.id == req.params.id);
  if (!filme) {
    return res.status(404).json({ erro: "Filme não encontrado" });
  }
  res.json(filme);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor de filmes rodando na porta ${PORT}`);
});

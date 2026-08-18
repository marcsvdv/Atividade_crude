const express = require("express");
const app = express();
app.use(express.json());

const produtos = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Teclado", preco: 150 },
  { id: 4, nome: "Monitor", preco: 1200 }
];

// GET /produtos
app.get("/produtos", (req, res) => {
  res.json(produtos);
});

// GET /caros -> preco > 1000
app.get("/caros", (req, res) => {
  const caros = produtos.filter(p => p.preco > 1000);
  res.json(caros);
});

// GET /baratos -> preco < 200
app.get("/baratos", (req, res) => {
  const baratos = produtos.filter(p => p.preco < 200);
  res.json(baratos);
});

// GET /produtos/:id
app.get("/produtos/:id", (req, res) => {
  const produto = produtos.find(p => p.id == req.params.id);
  if (!produto) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }
  res.json(produto);
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Servidor de produtos rodando na porta ${PORT}`);
});

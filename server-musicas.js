const express = require("express");
const app = express();
app.use(express.json());

const musicas = [
  { id: 1, titulo: "Dark Red", artista: "Steve Lacy", nota: 10 },
  { id: 2, titulo: "Instant Crush", artista: "Daft Punk", nota: 9 },
  { id: 3, titulo: "Chop Suey!", artista: "System of a Down", nota: 8 },
  { id: 4, titulo: "Backstage", artista: "Matuê", nota: 7 }
];

app.get("/musicas", (req, res) => {
  res.json(musicas);
});

app.get("/top", (req, res) => {
  const top = musicas.filter(m => m.nota >= 9);
  res.json(top);
});

app.get("/artista/:nome", (req, res) => {
  const nome = req.params.nome.toLowerCase();
  const resultado = musicas.filter(m => m.artista.toLowerCase() === nome);
  if (resultado.length === 0) {
    return res.status(404).json({ erro: "Nenhuma música encontrada para esse artista" });
  }
  res.json(resultado);
});

app.get("/musicas/:id", (req, res) => {
  const musica = musicas.find(m => m.id == req.params.id);
  if (!musica) {
    return res.status(404).json({ erro: "Música não encontrada" });
  }
  res.json(musica);
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Servidor de músicas rodando na porta ${PORT}`);
});

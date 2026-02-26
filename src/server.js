import express from "express";
import { listarTarefas, criarTarefa } from "./dados.js";

const app = express();
const PORTA = process.env.PORT || 3000;

// Middleware para ler JSON
app.use(express.json());

// ==========================
// ROTAS
// ==========================

// Rota raiz
app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "Servidor rodando com sucesso!",
    versao: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

// Rota GET - listar tarefas
app.get("/tarefas", (req, res) => {
  return res.status(200).json(listarTarefas());
});

// Rota POST - criar nova tarefa
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  // Validação obrigatória
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({
      erro: "Título é obrigatório."
    });
  }

  const novaTarefa = criarTarefa({ titulo });
  return res.status(201).json(novaTarefa);
});

// Iniciar servidor
app.listen(PORTA, () => {
  console.log(`✓ Servidor rodando em http://localhost:${PORTA}`);
});
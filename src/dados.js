const tarefas = [
  { id: 1, titulo: "Estudar Node.js", concluida: false },
  { id: 2, titulo: "Criar API de tarefas", concluida: false }
];

let proximoId =
  tarefas.length > 0 ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;

export function listarTarefas() {
  return tarefas;
}

export function criarTarefa({ titulo }) {
  const novaTarefa = {
    id: proximoId++,
    titulo: String(titulo).trim(),
    concluida: false
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

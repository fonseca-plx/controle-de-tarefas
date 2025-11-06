interface Tarefa {
  id: string;
  titulo: string;
  descricao?: string;
}

interface ColunaProps {
  titulo: string;
  tarefas: Tarefa[];
  onAdicionarTarefa: () => void;
}

export default function Coluna({ titulo, tarefas, onAdicionarTarefa }: ColunaProps) {
  return (
    <div className="coluna">
      {/* Título da coluna */}
      <div className="coluna-header">
        <h2>{titulo}</h2>
        <span className="contador-tarefas">{tarefas.length}</span>
      </div>

      {/* Espaço para as tarefas */}
      <div className="coluna-tarefas">
        {tarefas.length === 0 ? (
          <p className="mensagem-vazia">Nenhuma tarefa</p>
        ) : (
          tarefas.map((tarefa) => (
            <div key={tarefa.id} className="tarefa-card">
              <h3>{tarefa.titulo}</h3>
              {tarefa.descricao && <p>{tarefa.descricao}</p>}
            </div>
          ))
        )}
      </div>

      {/* Botão para adicionar tarefas */}
      <button 
        className="botao-adicionar" 
        onClick={onAdicionarTarefa}
      >
        + Adicionar Tarefa
      </button>
    </div>
  );
}
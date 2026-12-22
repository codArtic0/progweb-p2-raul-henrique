import ItemHabito from './ItemHabito.jsx';

export default function ListaHabitos({ habitos, onRemover }) {
  // Estado vazio: renderização condicional com um if antes do return.
  if (habitos.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum hábito ainda. Crie o primeiro no formulário, como &quot;Beber água&quot; com meta de 2000 ml.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Hábitos cadastrados e suas metas diárias</caption>
        <thead>
          <tr>
            <th scope="col">Hábito</th>
            <th scope="col">Tipo</th>
            <th scope="col">Meta por dia</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {/* Um array de hábitos vira um array de <ItemHabito />. A key identifica cada um. */}
          {habitos.map((habito) => (
            <ItemHabito key={habito.id} habito={habito} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

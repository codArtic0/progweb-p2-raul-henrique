import ItemHabito from './ItemHabito.jsx';
import Icone from './Icone.jsx';

export default function ListaHabitos({ habitos, onRemover }) {
  // Estado vazio: renderização condicional com um if antes do return.
  if (habitos.length === 0) {
    return (
      <div className="estado">
        <span className="estado-icone"><Icone nome="alvo" /></span>
        <p className="estado-titulo">Nenhum hábito ainda</p>
        <p className="estado-texto">
          Crie o primeiro no formulário ao lado, como &quot;Beber água&quot; com meta de 2000 ml.
        </p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0 tabela-cartoes">
        <caption className="visually-hidden">Hábitos cadastrados e suas metas diárias</caption>
        <thead>
          <tr>
            <th scope="col">Hábito</th>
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

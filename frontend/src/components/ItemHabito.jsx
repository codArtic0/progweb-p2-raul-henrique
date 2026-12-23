import { TIPOS, formatarMeta } from '../services/habitoRegras.js';
import Icone from './Icone.jsx';

// Uma linha da tabela. Recebe UM hábito por props e só lê: props são somente leitura.
// Para remover, a linha não mexe em lista nenhuma: ela AVISA o pai, chamando onRemover.
export default function ItemHabito({ habito, onRemover }) {
  const tipo = TIPOS[habito.tipo];
  return (
    <tr>
      <td>
        <span className="d-flex align-items-center gap-3">
          <span className={`chip-tipo tipo-${habito.tipo}`}>
            <Icone nome={tipo.icone} />
          </span>
          <span className="d-flex flex-column">
            <span className="fw-semibold">{habito.nome}</span>
            <small className="text-body-secondary">{tipo.rotulo}</small>
          </span>
        </span>
      </td>
      <td className="numero text-nowrap" data-rotulo="Meta por dia">{formatarMeta(habito)}</td>
      <td className="text-end celula-acoes">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger btn-icone position-relative"
          onClick={() => onRemover(habito)}
          title={`Remover ${habito.nome}`}
        >
          <Icone nome="lixeira" />
          {/* Sem isto, o leitor de tela diz "botão, botão, botão". */}
          <span className="visually-hidden">Remover {habito.nome}</span>
        </button>
      </td>
    </tr>
  );
}

import { TIPOS, formatarMeta } from '../services/habitoRegras.js';

// Uma linha da tabela. Recebe UM hábito por props e só lê: props são somente leitura.
// Para remover, a linha não mexe em lista nenhuma: ela AVISA o pai, chamando onRemover.
export default function ItemHabito({ habito, onRemover }) {
  return (
    <tr>
      <td className="fw-semibold">{habito.nome}</td>
      <td>{TIPOS[habito.tipo].rotulo}</td>
      <td className="text-nowrap">{formatarMeta(habito)}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(habito)}
        >
          Remover
          {/* Sem isto, o leitor de tela diz "Remover, Remover, Remover". */}
          <span className="visually-hidden"> {habito.nome}</span>
        </button>
      </td>
    </tr>
  );
}

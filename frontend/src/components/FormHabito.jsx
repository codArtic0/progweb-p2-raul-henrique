import { useRef, useState } from 'react';
import { TIPOS } from '../services/habitoRegras.js';

const VAZIO = { nome: '', tipo: 'treino', meta: '' };

// Formulário controlado: o que está em cada campo mora no estado.
// Extra da S7: um único estado (objeto) para todos os campos, com um único onChange.
// O formulário não sabe o que é "cadastrar": ele entrega os campos ao pai (onCadastrar),
// que devolve um objeto de erros (um por campo). Vazio = deu certo.
export default function FormHabito({ onCadastrar }) {
  const [campos, setCampos] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const nomeRef = useRef(null);
  const tipoRef = useRef(null);
  const metaRef = useRef(null);

  // O name de cada campo é a chave do objeto: [evento.target.name] troca só ela.
  function handleChange(evento) {
    setCampos({ ...campos, [evento.target.name]: evento.target.value });
  }

  function handleSubmit(evento) {
    evento.preventDefault(); // sem isto, o navegador recarrega a página
    const erroDosCampos = onCadastrar(campos);
    setErros(erroDosCampos);

    const primeiro = ['nome', 'tipo', 'meta'].find((campo) => erroDosCampos[campo]);
    if (primeiro) {
      const refs = { nome: nomeRef, tipo: tipoRef, meta: metaRef };
      refs[primeiro].current.focus(); // o foco vai para o primeiro campo com erro
      return;
    }
    // Limpar o formulário é limpar o estado.
    setCampos(VAZIO);
  }

  // Erro junto do campo: classe do Bootstrap, aria-invalid e a frase ligada por aria-describedby.
  function propsDoCampo(campo, classeBase) {
    return erros[campo]
      ? { className: `${classeBase} is-invalid`, 'aria-invalid': true, 'aria-describedby': `hab-${campo}-erro` }
      : { className: classeBase };
  }

  // Extra: o botão fica desabilitado enquanto o nome está vazio (é uma conta sobre o estado).
  // Botão desabilitado precisa de uma dica dizendo o que falta (Semana 6).
  const semNome = !campos.nome.trim();

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="hab-nome" className="form-label">Nome</label>
        <input
          id="hab-nome"
          name="nome"
          ref={nomeRef}
          type="text"
          placeholder="Ex.: Musculação"
          {...propsDoCampo('nome', 'form-control')}
          value={campos.nome}
          onChange={handleChange}
        />
        {erros.nome && <div id="hab-nome-erro" className="invalid-feedback">{erros.nome}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="hab-tipo" className="form-label">Tipo</label>
        <select
          id="hab-tipo"
          name="tipo"
          ref={tipoRef}
          {...propsDoCampo('tipo', 'form-select')}
          value={campos.tipo}
          onChange={handleChange}
        >
          {Object.entries(TIPOS).map(([valor, { rotulo, unidade }]) => (
            <option key={valor} value={valor}>{rotulo} ({unidade})</option>
          ))}
        </select>
        {erros.tipo && <div id="hab-tipo-erro" className="invalid-feedback">{erros.tipo}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="hab-meta" className="form-label">Meta por dia</label>
        <div className="input-group has-validation">
        <input
          id="hab-meta"
          name="meta"
          ref={metaRef}
          type="number"
          min="1"
          step="1"
          {...propsDoCampo('meta', 'form-control')}
          value={campos.meta}
          onChange={handleChange}
        />
        <span className="input-group-text">{TIPOS[campos.tipo]?.unidade}</span>
        {erros.meta && <div id="hab-meta-erro" className="invalid-feedback">{erros.meta}</div>}
        </div>
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={semNome}
        aria-describedby={semNome ? 'hab-dica-botao' : undefined}
      >
        Cadastrar hábito
      </button>
      {semNome && (
        <div id="hab-dica-botao" className="form-text">
          Preencha o nome para liberar o botão.
        </div>
      )}
    </form>
  );
}

import { useRef, useState } from 'react';
import { TIPOS } from '../services/habitoRegras.js';

// Formulário controlado: o que está em cada campo mora no estado.
// O formulário não sabe o que é "cadastrar": ele entrega os campos ao pai (onCadastrar),
// que devolve um objeto de erros (um por campo). Vazio = deu certo.
export default function FormHabito({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('treino');
  const [meta, setMeta] = useState('');
  const [erros, setErros] = useState({});
  const nomeRef = useRef(null);
  const tipoRef = useRef(null);
  const metaRef = useRef(null);

  function handleSubmit(evento) {
    evento.preventDefault(); // sem isto, o navegador recarrega a página
    const erroDosCampos = onCadastrar({ nome, tipo, meta });
    setErros(erroDosCampos);

    const primeiro = ['nome', 'tipo', 'meta'].find((campo) => erroDosCampos[campo]);
    if (primeiro) {
      const campos = { nome: nomeRef, tipo: tipoRef, meta: metaRef };
      campos[primeiro].current.focus(); // o foco vai para o primeiro campo com erro
      return;
    }
    // Limpar o formulário é limpar o estado.
    setNome('');
    setTipo('treino');
    setMeta('');
  }

  // Erro junto do campo: classe do Bootstrap, aria-invalid e a frase ligada por aria-describedby.
  function propsDoCampo(campo) {
    return erros[campo]
      ? { className: 'form-control is-invalid', 'aria-invalid': true, 'aria-describedby': `hab-${campo}-erro` }
      : { className: 'form-control' };
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="hab-nome" className="form-label">Nome</label>
        <input
          id="hab-nome"
          ref={nomeRef}
          type="text"
          placeholder="Ex.: Musculação"
          {...propsDoCampo('nome')}
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
        {erros.nome && <div id="hab-nome-erro" className="invalid-feedback">{erros.nome}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="hab-tipo" className="form-label">Tipo</label>
        <select
          id="hab-tipo"
          ref={tipoRef}
          {...propsDoCampo('tipo')}
          className={erros.tipo ? 'form-select is-invalid' : 'form-select'}
          value={tipo}
          onChange={(evento) => setTipo(evento.target.value)}
        >
          {Object.entries(TIPOS).map(([valor, { rotulo, unidade }]) => (
            <option key={valor} value={valor}>{rotulo} ({unidade})</option>
          ))}
        </select>
        {erros.tipo && <div id="hab-tipo-erro" className="invalid-feedback">{erros.tipo}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="hab-meta" className="form-label">Meta por dia ({TIPOS[tipo].unidade})</label>
        <input
          id="hab-meta"
          ref={metaRef}
          type="number"
          min="1"
          step="1"
          {...propsDoCampo('meta')}
          value={meta}
          onChange={(evento) => setMeta(evento.target.value)}
        />
        {erros.meta && <div id="hab-meta-erro" className="invalid-feedback">{erros.meta}</div>}
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar hábito</button>
    </form>
  );
}

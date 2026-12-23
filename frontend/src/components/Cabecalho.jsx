import { useState } from 'react';
import Icone from './Icone.jsx';

// Tema claro/escuro. O index.html já aplicou o tema salvo antes de pintar a página.
function temaAtual() {
  return document.documentElement.dataset.bsTheme === 'light' ? 'light' : 'dark';
}

// Um componente é uma função que recebe props e devolve JSX.
export default function Cabecalho({ titulo, subtitulo }) {
  const [tema, setTema] = useState(temaAtual);
  const escuro = tema === 'dark';

  function alternar() {
    const novo = escuro ? 'light' : 'dark';
    document.documentElement.dataset.bsTheme = novo;
    try { localStorage.setItem('tema', novo); } catch { /* vale só nesta visita */ }
    setTema(novo);
  }

  return (
    <>
      <header className="topo">
        <nav className="container topo-nav" aria-label="Principal">
          <a className="marca" href="#conteudo" aria-label="TrackerFit, início">
            <span className="marca-quadrado" aria-hidden="true"></span>
            <span className="marca-nome">trackerfit</span>
          </a>
          <button
            type="button"
            className="btn-tema ms-auto"
            onClick={alternar}
            aria-label="Alternar tema claro e escuro"
            title={escuro ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
          >
            <Icone nome={escuro ? 'sol' : 'lua'} />
          </button>
        </nav>
      </header>
      <div className="container">
        <div className="pagina-cabecalho">
          <h1>{titulo}</h1>
          <p className="pagina-data">{subtitulo}</p>
        </div>
      </div>
    </>
  );
}

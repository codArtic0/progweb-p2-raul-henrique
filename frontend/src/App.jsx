import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormHabito from './components/FormHabito.jsx';
import ListaHabitos from './components/ListaHabitos.jsx';
import { habitosIniciais } from './data/habitos.js';
import { prepararHabito, validarHabito } from './services/habitoRegras.js';

export default function App() {
  // Estado: a memória do componente. Mudou o estado, o React desenha de novo.
  // Mora aqui porque o formulário e a lista precisam dele: é o pai comum dos dois.
  const [habitos, setHabitos] = useState(habitosIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }

  // Devolve um objeto com um erro por campo. Objeto vazio = cadastrou.
  function cadastrar(campos) {
    const erros = validarHabito(campos, habitos);
    if (Object.keys(erros).length > 0) {
      setAviso({ tipo: 'erro', texto: 'Corrija os campos destacados no formulário.' });
      return erros;
    }
    const dados = prepararHabito(campos);
    const id = Math.max(0, ...habitos.map((h) => h.id)) + 1;
    // Nunca altere o array que está no estado: crie um novo, com o hábito no fim.
    setHabitos([...habitos, { id, ...dados }]);
    setAviso({ tipo: 'sucesso', texto: `hábito ${dados.nome} cadastrado.` });
    return {};
  }

  function remover(habito) {
    if (!confirm(`Remover o hábito "${habito.nome}"? Esta ação não pode ser desfeita.`)) return;
    // De novo um array novo, agora sem o hábito.
    setHabitos(habitos.filter((h) => h.id !== habito.id));
    setAviso({ tipo: 'sucesso', texto: `hábito ${habito.nome} removido.` });
  }

  return (
    <>
      <Cabecalho
        titulo="TrackerFit · Hábitos"
        subtitulo="O que você acompanha e a meta de cada dia"
      />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo hábito</h2>
              </div>
              <div className="card-body">
                <FormHabito onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Hábitos ({habitos.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaHabitos habitos={habitos} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

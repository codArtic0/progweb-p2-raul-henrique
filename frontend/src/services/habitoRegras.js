// Regras do lado do front, as mesmas do habitoService.js do Projeto 1.
// Funções puras: não conhecem React, nem DOM, nem fetch.

// O tipo define a unidade da meta: treino e sono em minutos, água em ml.
export const TIPOS = {
  treino: { rotulo: 'Treino', unidade: 'min' },
  agua: { rotulo: 'Água', unidade: 'ml' },
  sono: { rotulo: 'Sono', unidade: 'min' },
};

export function formatarMeta(habito) {
  return `${habito.meta} ${TIPOS[habito.tipo].unidade}`;
}

// Confere os campos e devolve um objeto com uma frase por campo errado.
// Objeto vazio = tudo certo. É assim que o erro aparece junto do campo (problema 1 do relatório).
export function validarHabito({ nome, tipo, meta }, habitosExistentes = []) {
  const erros = {};
  const nomeLimpo = (nome ?? '').trim();
  if (!nomeLimpo) {
    erros.nome = 'Informe o nome do hábito.';
  } else if (habitosExistentes.some((h) => h.nome.toLowerCase() === nomeLimpo.toLowerCase())) {
    erros.nome = 'Já existe um hábito com este nome.';
  }
  if (!TIPOS[tipo]) erros.tipo = 'Escolha o tipo do hábito.';
  if (!(Number(meta) > 0)) erros.meta = 'A meta deve ser um número maior que zero.';
  return erros;
}

// Limpa o que veio do formulário (tudo é string) e devolve o hábito pronto, sem id.
export function prepararHabito({ nome, tipo, meta }) {
  return { nome: nome.trim(), tipo, meta: Number(meta), criadoEm: new Date().toISOString() };
}

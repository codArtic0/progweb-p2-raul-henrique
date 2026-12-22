# Protótipo — Projeto 2

Autor: Raul Henrique

## O produto
Um sistema para acompanhar hábitos fitness (treino, água e sono) que permite definir uma meta diária para cada hábito, registrar o dia e ver se a meta foi batida e quantos dias seguidos.

## Telas do fluxo principal
1. **Painel (Hoje):** resumo (sequência, metas batidas, hábitos, registros), um cartão por hábito com o progresso de hoje e o botão "Registrar".
2. **Hábitos:** lista dos hábitos com a meta de cada um e o formulário "Novo hábito" (nome, tipo, meta por dia).
3. **Registros:** formulário "Registrar" (hábito, data, quanto você fez) e a lista de registros com a barra de progresso da meta.

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Erros de formulário aparecem num quadro no canto da tela, longe do campo, e o campo não é marcado | 9 (diagnosticar o erro); WCAG 3.3.1 | 3 | **Já resolvido no código de hoje** (`frontend/`): cada campo mostra a sua frase de erro logo abaixo (`invalid-feedback`), com `aria-invalid` e `aria-describedby`, e o foco vai para o primeiro campo com erro (nome repetido, meta inválida). O aviso do topo só resume ("Corrija os campos destacados"). Extra: o botão "Cadastrar hábito" fica desabilitado enquanto o nome está vazio, com a dica "Preencha o nome para liberar o botão." |
| 2 | O resumo e o painel "Hoje" ficam em branco, sem explicação, enquanto a API demora ou quando ela cai | 1 (status do sistema); SPA (estado de carregamento) | 2 | No protótipo, o painel Hoje e o resumo têm os quatro estados (carregando, erro com "Tentar de novo", vazio e sucesso). No código, entra com a API na Semana 9 |
| 3 | O formulário de registro aceita data no futuro (01/01/2030) | 5 (prevenção de erros) | 2 | O campo Data só aceita até hoje (`max`) e a regra também valida no serviço. Entra com a tela de Registros |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `App`, `Cabecalho`, `Aviso`, `FormHabito`, `ListaHabitos`, `ItemHabito`.
- Estado e onde ele mora:
  - `habitos` (a lista) e `aviso` (o resultado da última ação) moram no `App`, porque o formulário e a lista precisam da lista (o `App` é o pai comum dos dois).
  - `campos` (um objeto com `nome`, `tipo` e `meta`, atualizado por um único `onChange`) e `erros` moram no `FormHabito`, porque só o formulário usa o que está digitado.

## Link do Figma
https://www.figma.com/design/69oscDi6UVCbxzNqycZ8tk/Projeto-2---Raul-Henrique?node-id=0-1&t=7EQMTOyC5r50PAJg-1

Fluxo principal (no Present, começa em "1 Hábitos"): clicar no campo Nome → preencher e clicar em "Cadastrar hábito" → lista com aviso de sucesso → "Remover" → confirmação com o nome do hábito → lista com aviso de remoção. O título do cabeçalho volta ao início e o botão "Cancelar" volta para a lista. Também há os quatro estados da lista (vazio, carregando, erro, sucesso) e os frames dos problemas 1 (erro junto do campo) e 3 (data no futuro).

## Teste com uma pessoa

**Tarefa dada, sem explicação:** "cadastre um hábito e depois remova".

**Resultado:** a tarefa foi concluída pelo caminho esperado, em 5 cliques (campo Nome → Cadastrar hábito → Remover na linha "Meditação" → Remover na confirmação → lista com o aviso "removido").

**Dois pontos em que travou:**
1. **Cliques sem resposta antes de digitar.** Na tela 1, o botão "Cadastrar hábito" (desabilitado), o Tipo e a Meta não respondem; só o campo Nome leva à tela 2. A dica "Preencha o nome para liberar o botão." existe, mas não explica por que o clique não faz nada.
2. **Remover só funciona em uma linha.** Na tela 3, só o Remover da linha "Meditação" abre a confirmação. Quem tenta remover "Academia", "Beber água" ou "Dormir bem" acha que o protótipo quebrou.

**O que isso muda no projeto:** no React, o botão desabilitado já tem a dica ao lado, e o Remover existe em todas as linhas. A trava 2 é uma limitação só do protótipo (um frame de confirmação por hábito). A trava 1 reforça manter a dica visível junto do botão.

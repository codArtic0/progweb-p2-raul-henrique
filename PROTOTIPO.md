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
(em casa: cole aqui o link de compartilhamento)

## Teste com uma pessoa
(em casa: quem testou e dois pontos em que ela travou)

# Alterações do Frontend — 19/12/2026

Commit `250b60a` (branch `Main`) — deploy automático na Vercel.

## 1. Erro "Failed to execute 'insertBefore' on 'Node'"

**Sintoma:** tela "Unexpected Application Error!" em `week-pag.vercel.app`.

**Causa provável:** o `index.html` declarava `<html lang="en">`, mas o conteúdo é
em português. O Chrome oferece traduzir a página e, ao traduzir, troca os textos
por `<font>` no DOM. O React perde a referência dos nós e falha ao atualizar
(`insertBefore ... is not a child of this node`). Extensões que alteram texto
causam o mesmo efeito. A causa não foi reproduzida; é uma hipótese.

**Correção:**
- `index.html`: `lang="pt-BR"`, `translate="no"` e `<meta name="google" content="notranslate">`.
- Novo `src/routes/RouteError.tsx`: tela amigável com botão "Recarregar".
- `src/routes/index.tsx`: todas as rotas dentro de um `errorElement` com essa tela.

**Como validar:** abrir o site no Chrome, traduzir a página e navegar. Não deve mais quebrar.
Se o erro voltar com tradução e extensões desligadas, investigar `OnboardingPage` e `HomePage`.

## 2. Excluir palestra pelo admin

O menu "⋮ → Deletar" dos cards já existia na visão de lista. Na visão de
calendário semanal, clicar numa palestra só abria a edição.

- `src/app/components/PalestraFormModal.tsx`: nova prop opcional `onDelete`.
  No modo edição, mostra o botão vermelho **Excluir** no rodapé.
- `src/pages/AdminPage.tsx`: passa `onDelete`, que fecha o modal e abre o
  `DeleteConfirmDialog` já existente (mesmo fluxo da lista).

Fluxo: Excluir → confirmação → `usePalestraStore.deletePalestra` →
`DELETE /api/palestras/:id` → remoção do estado local.

Observação: `palestraService.deletePalestra` devolve apenas `true`/`false`. Um 403
(sem permissão de admin) aparece como "Não foi possível deletar a palestra", sem
distinguir a causa.

## Verificação
- `vite build` concluído sem erros (aviso de chunk acima de 500 kB, já conhecido).
- Teste manual da exclusão em produção ainda pendente.

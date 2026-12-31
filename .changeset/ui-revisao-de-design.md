---
"@gaia-dev/ui": major
---

Revisão geral dos componentes. Atualize junto com o `@gaia-dev/theme` 3.2: o CSS usa tokens novos dele.

O que pode exigir ajuste no app:

- `react`, `react-dom` e `react-router-dom` viram `peerDependencies`: o app usa a própria cópia.
- Botões e campos têm a mesma altura: `Button` padrão passa de 32 para 36px, `sm` de 28 para 32px e `lg` de 36 para 40px.
- Os textos embutidos agora são em português (`Multicheck`, `DatePicker`, `FileUpload`, `ColorPicker`). Todos podem ser trocados por props.
- `DatePicker disabled` desliga o campo inteiro. Para bloquear dias, use `disabledDates`. Com `language="en"`, a data sai como MM/dd/yyyy.
- O pacote agora publica o código compilado (ESM, com tipos) em vez do TypeScript. O import continua `@gaia-dev/ui`, e o CSS de cada componente vem junto. Imports de `@gaia-dev/ui/src/...` deixam de funcionar.
- O `ScrollArea` recebe foco pelo teclado. Se o conteúdo já tem itens focáveis, passe `tabIndex={-1}`.

Novidades:

- Funciona no Next.js (App Router) sem `transpilePackages`.
- `Button loading`; `Checkbox indeterminate`; `Progress` sem `value` mostra espera sem previsão.
- `Table density="compact"`; `TableHead` com `numeric`, `sort` e `onSort`; `TableCell numeric`.
- `Multicheck` com `error`, `hint`, `required` e `disabled`, e aviso ao chegar no limite.
- `DatePicker clearable`, e o calendário fecha ao escolher o dia.
- `value`/`onValueChange` nos campos, `onPageChange` na paginação e `onOpenChange` no modal. Os nomes antigos continuam funcionando.

Correções:

- `NavigationMenu` quebra linha em tela estreita em vez de cortar itens.
- `Carousel` e gráficos respeitam "reduzir movimento".
- `BreadcrumbLink asChild` mantém a cor do filho.
- Esc e foco voltam a funcionar em `Combobox` e `ColorPicker` dentro de `Dialog`.
- As buscas ignoram acentos, e a lista do `Combobox` rola com o teclado.
- `FileUpload` mostra o motivo quando recusa um arquivo.

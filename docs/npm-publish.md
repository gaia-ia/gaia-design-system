# Publicação no npm

O workflow `.github/workflows/release.yml` publica `@gaia-dev/ui` e `@gaia-dev/theme` sem token. O npm confia direto nesse workflow ([trusted publishing](https://docs.npmjs.com/trusted-publishers)), então não há nada para renovar.

## Cadastro no npm

Uma vez por pacote, por alguém que seja dono dele no npm:

- https://www.npmjs.com/package/@gaia-dev/ui/access
- https://www.npmjs.com/package/@gaia-dev/theme/access

Em **Trusted Publisher**, escolha **GitHub Actions** e preencha:

| Campo                    | Valor                                  |
| ------------------------ | -------------------------------------- |
| **Organization or user** | `gaia-ia`                              |
| **Repository**           | `gaia-design-system`                   |
| **Workflow filename**    | `release.yml`                          |
| **Environment name**     | (deixe vazio)                          |
| **Allowed actions**      | marque também a opção do `npm publish` |

O npm não confere os dados ao salvar: um erro de digitação só aparece na hora de publicar.

**A primeira publicação precisa sair em até 2 dias.** Depois disso o cadastro expira, e é preciso apagar e criar outro.

## Quando mexer nisto

- **Mudou o nome do repositório ou do workflow:** apague o cadastro nos dois pacotes, crie de novo e atualize `repository.url` no `package.json` de cada um.
- **Pacote novo:** o cadastro fica nas configurações do pacote, então ele precisa existir antes. Um dono publica a primeira versão à mão e depois faz o cadastro acima.

## Se a publicação falhar

Erro `E404` ou `ENEEDAUTH` ao publicar é quase sempre permissão, não pacote inexistente. Confira nesta ordem:

1. O cadastro existe nos dois pacotes, com os valores da tabela
2. O workflow tem `id-token: write` e usa npm 11.5.1 ou mais novo
3. `repository.url` nos dois `package.json` aponta para este repositório

Corrigido o motivo, rode o workflow de novo em **Actions → Release → Re-run jobs**. Não precisa de commit novo.

## Por que não usamos mais token

O npm encerra em 28/02/2027 a publicação direta com token que dispensa o 2FA, que era o usado aqui ([aviso](https://github.blog/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/)).

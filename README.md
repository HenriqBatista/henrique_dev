# henrique_dev

Portfólio de Henrique Batista Veloso, desenvolvedor full stack. Página única em português (`/`), inglês (`/en/`) e espanhol (`/es/`).

O visual imita um impresso de risografia em duas tintas. Ao rolar, cada seção sobe como uma faixa de letreiro de ônibus e cobre a anterior. Quando ela para, a tinta rosa se encaixa na azul.

## Como rodar

Requisitos: Node 22.23.4 ou mais novo (o `.nvmrc` fixa o 24) e pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # checa os tipos e gera dist/
pnpm preview    # serve o dist/
```

## Onde mudar cada coisa

| O quê | Onde |
|---|---|
| Cores | `src/styles/global.css`, no bloco `:root` |
| Textos nos três idiomas | `src/i18n/pt.ts`, `en.ts` e `es.ts`. Se faltar uma chave em um idioma, o build falha |
| Links dos projetos e contatos | `src/data/projects.ts` |
| Novo projeto na lista curta | um item em `moreProjects` e a descrição em `more.items` nos três idiomas |
| Currículo | salve o PDF como `public/curriculo-henrique-batista.pdf`; o botão aparece sozinho |
| Seções | `src/components/`, um arquivo por faixa |

## Retrato

As duas chapas do retrato saem da foto em `src/assets/henrique.jpg`:

```bash
node scripts/portrait.mjs src/assets/henrique.jpg <pasta-temporária>
node scripts/riso.mjs <pasta-temporária>
```

O primeiro gera a retícula rosa e a chapa azul. O segundo as converte para WebP em `src/assets/riso/` e gera a textura de falhas de tinta. O preenchimento do rosto em `portrait.mjs` foi ajustado para esta foto; com outra foto, confira o resultado.

## Tecnologia

Astro 7 e TypeScript, sem framework de interface no navegador. O efeito de rolagem é CSS (`animation-timeline`), e um script pequeno mede as faixas e cuida do foco pelo teclado. Sem JavaScript ou com movimento reduzido, todo o conteúdo continua visível.

# Livro de Regras (nome provisório)

O livro de regras de um RPG de mesa jogado só com d6, como site. Feito com [Astro](https://astro.build) e
[Starlight](https://starlight.astro.build), publicado no GitHub Pages. O texto é em português.

O nome do sistema fica num lugar só: `TITLE` em `astro.config.mjs`.

## Onde está cada coisa

| Pasta ou arquivo | O que tem |
|---|---|
| `src/content/docs/` | As páginas do livro, uma por assunto (`.mdx`). A subpasta `first-adventure/` tem a Primeira aventura. |
| `src/data/` | Os dados, cada coisa num lugar só: `skills.json`, `items.json`, `enemies.json`, `effects.json`, `dice.json` e `symbols.json` (as dicas dos símbolos). |
| `src/components/` | O que monta cartões, fichas, filtros, figuras e as dicas dos símbolos. `overrides/` troca partes do Starlight. |
| `src/lib/` | Ajudantes: rótulos e endereços (`book.ts`), pedaços das fichas (`sheets.ts`) e o acabamento de cada página (`postprocess.ts`). |
| `src/middleware.ts` | Passa o acabamento em cada página: ícones dos símbolos, cores das faixas e links automáticos. |
| `src/assets/images/` | As imagens originais (`.png`). O Astro gera as versões leves na hora de montar. |
| `src/styles/custom.css` | O visual: papel creme e tinta, claro e escuro, cores das faixas, de raridade e de classe. |
| `public/icons/` | Os ícones dos símbolos (game-icons.net, CC BY 3.0; veja `CREDITS.md`). |
| `prompts/images/` | Os prompts das imagens e os scripts que chamam o Codex CLI. |
| `astro.config.mjs` | Nome, menu lateral (3 grupos, na ordem do livro) e o resto da configuração. |

## Editar pelo GitHub

Abra o arquivo no GitHub, clique no lápis, mude e faça o commit na `main`. O site é publicado sozinho em
uns minutos (aba **Actions**).

**Texto de uma página:** `src/content/docs/<página>.mdx`. É Markdown, com algumas peças a mais:

| No arquivo | Vira |
|---|---|
| `:::note[Exemplo]` … `:::` | a caixa de Exemplo |
| `:::tip[Dica]` … `:::` | a caixa de Dica |
| `<Figure id="alvos" alt="descrição" caption="legenda" />` | a figura `src/assets/images/diagrams/alvos.png`; sem `caption`, a legenda é a 1ª frase da descrição |
| `<SkillList />`, `<ItemList />`, `<ConsumableList />`, `<EffectList />`, `<DiceTable />`, `<EnemyList />` | as listas, com filtros, a partir de `src/data/` |
| `<CharacterSheet />` · `<CharacterSheet ready="Guerreiro" />` | a ficha do personagem em branco · pronta |
| `<EnemySheet />` · `<EnemySheet name="Rato da peste" level={1} label="A" />` | a ficha do inimigo em branco · pronta para a mesa |
| `<PrintSheet number={1} title="…" kind="…">` … `</PrintSheet>` | uma folha A4 em Para imprimir |

- O componente precisa de um `import` no alto da página, como os que já estão lá.
- Os símbolos do jogo (🩸, ⏳, ⚔...) viram ícones com dica sozinhos. Escreva o símbolo e o nome juntos (`🩸 Sangra`) para virar um link para o efeito.
- O primeiro nome de habilidade, item, efeito ou inimigo em cada página vira link sozinho.
- **Links entre páginas:** caminho relativo, como `[Fim do combate](../combat/#fim)`.
- **Âncoras:** `<a id="fim"></a>` numa linha antes do título. Todo título também tem a sua, tirada do texto.
- Nos `.mdx`, `{`, `}` e `<` são especiais. Para escrever esses sinais, use `\{`, `\}` e `\<`.

**Dados (habilidades, itens, inimigos, efeitos, dados):** edite o `.json` em `src/data/`. Os textos já estão nos
termos finais e aceitam `**negrito**` e `*itálico*`. O que dá para calcular não fica escrito: quem deixa cada
item sai do drop dos inimigos; "Aparece em" dos efeitos sai dos textos; as chances dos dados saem das faces.

**Menu lateral e ordem das páginas:** `sidebar` em `astro.config.mjs`. "Anterior" e "Próxima" seguem essa ordem.
O caminho curto de quem nunca jogou fica em `src/components/overrides/Pagination.astro`.

## Rodar no computador

Precisa do Node 24 e do npm.

```sh
npm install        # uma vez
npm run dev        # site em http://localhost:4321/tabletop-rpg/, atualiza ao salvar
npm run build      # monta o site em dist/
npm run preview    # abre o site montado
npm run check      # depois do build: confere links, âncoras e ids repetidos
```

## Publicar no GitHub Pages

1. Crie o repositório no GitHub e envie este projeto para a `main`.
2. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
3. Cada push na `main` roda `.github/workflows/deploy.yml` e publica em `https://<dono>.github.io/<repositório>/`.

O endereço sai do nome do repositório, então trocar o nome dele não quebra nada. Com domínio próprio, ajuste
`site` e `base` em `astro.config.mjs`.

## Gerar imagens

As imagens são desenhadas pelo [Codex CLI](https://github.com/openai/codex) (precisa estar instalado e logado).
A lista, com o prompt mais novo de cada imagem, é `prompts/images/image-list.json`. O estilo está em
`prompts/images/style-guide.md` e as regras em `prompts/images/image-guide.md`; as referências de traço ficam em
`prompts/images/references/`.

```sh
prompts/images/generate.sh            # desenha as que faltam, 4 por vez
prompts/images/generate.sh enemies    # só as de uma pasta
prompts/images/redo.sh src/assets/images/diagrams/alvos.png   # redesenha uma, por cima
```

Para uma imagem nova: ponha uma entrada em `image-list.json` (`file` e `prompt`), rode `generate.sh` e use a
imagem na página ou no `.json`. O registro de cada sessão do Codex fica em `prompts/images/logs/`.

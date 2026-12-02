# Guia de imagens do livro

> Veio do livro antigo. Os caminhos foram trocados pelos deste repositório: as imagens ficam em `src/assets/images/<pasta>/` e as referências em `prompts/images/references/`.


Aprovado pelo dono em 26/11/2026. Toda imagem nova do livro segue este guia, para todas saírem com a mesma cara. O histórico das versões está em `estilo-ilustracoes.md`.

As imagens são feitas pelo **Codex**, com a ferramenta de gerar imagem dele. O jeito de rodar está no fim deste guia.

---

## 1. O que vale para tudo

| Item | Regra |
|---|---|
| **Traço** | Tinta preta grossa, com hachura de gravura nas sombras. |
| **Luz** | Vem de cima, à esquerda. A sombra fica sempre do lado direito e embaixo. |
| **Cores** | Terrosas, chapadas, com textura de papel impresso: vermelho tijolo, laranja, amarelo, verde, azul acinzentado, cinza ferro, marrom couro. Sem degradê liso e sem brilho de plástico. |
| **Contorno** | Um contorno externo preto, grosso e uniforme em volta da figura inteira. |
| **Texto** | Só nos diagramas. Retrato e ícone nunca têm texto. |
| **Originalidade** | A arte é nossa. Pode se inspirar em princípios gerais de outros jogos, mas não copia desenho, forma, moldura ou personagem de nenhum. |

**Imagens de referência aprovadas,** em `prompts/images/references/`. Toda geração começa olhando estas imagens:

| Arquivo | O que mostra |
|---|---|
| `ref-icone-comum-couraca.png` | ícone Comum |
| `ref-icone-comum-pocao.png` | ícone Comum (consumível) |
| `ref-icone-raro-machado.png` | ícone Raro |
| `ref-icone-epico-espada-de-luz.png` | ícone Épico |
| `ref-icone-lendario-armadura-de-espinhos.png` | ícone Lendário |
| `ref-icone-lendario-cajado-do-inverno.png` | ícone Lendário |
| `ref-hab-meio-G1.png`, `-L1`, `-C1`, `-M1`, `-P1`, `-M4` | ícone de habilidade, meio-termo (o L1 ainda sem a faca) |
| `ref-retrato-classe-maga.png` | retrato de classe |
| `ref-retrato-monstro-rato.png` | retrato de monstro |
| `ref-diagrama-faixas.png` | diagrama |

---

## 2. Os três tipos de imagem

### Retrato (classes e monstros)

- **Formato:** quadrado 1:1, fundo de papel creme com textura leve, sem cenário. Só uma sombra simples no chão.
- **Pose:** um personagem só, de corpo inteiro, em três quartos, em pose de luta.
- **Monstro:** precisa mostrar o que ele faz na luta. Exemplos: o que cura tem luz de cura nas mãos; o que congela tem cristais de gelo.
- **Chefe:** mais imponente que os comuns, com roupa ou corpo mais rico, mas no mesmo traço.
- **A referência serve só para o traço.** Roupa, silhueta e cor nunca se copiam da referência. Em 26/11 as 5 classes saíram com o mesmo manto azul, e o dono reprovou.
- **Cada classe tem a sua silhueta, a sua cor e uma peça própria.** Ela tem que ser reconhecida só pela sombra. Só uma classe usa capa. A tabela de cada classe está em `img/classes-v2/analise-classes.md`.
- **Nenhum símbolo religioso do mundo real.** O símbolo sagrado do jogo é um sol.
- **Comuns:** podem ter armas, mas o nome deles nunca cita a arma.

### Ícone (habilidades e itens)

- **Formato:** quadrado 1:1, **fundo transparente**, sem círculo e sem moldura.
- **Tamanho:** o objeto ocupa de 85% a 95% do quadro, sem cortar as pontas.
- **Posição:** a natural do objeto. Arma longa fica na diagonal. Poção, armadura, elmo, anel e bota ficam em pé ou de frente.
- **Leitura:** tem que ser reconhecido em 64 px e também em silhueta preta. Se não for, simplifique a forma antes de pôr textura.
- **Habilidade:** um objeto ou um gesto que mostre o que ela faz. Exemplos: uma bola de fogo; um machado rachando um escudo; mãos com luz de cura.
- **Habilidade no estilo meio-termo** (aprovado em 27/11/2026). Referências: `prompts/images/references/ref-hab-meio-*.png`.
  - Uma forma principal única, grande e limpa, enchendo 85% a 90% do quadro.
  - Hachura só nas sombras, sem muitas linhas por dentro.
  - **Detalhes:** sempre que der, ponha os que ajudam a entender a habilidade (a faca junto do corte, as gotas de sangue). Só fica o que continua legível em 48 px; o que vira mancha pequeno, sai.
  - Cada habilidade com silhueta diferente das outras, e a cor da classe dominando: Guerreiro vermelho tijolo, Ladina verde-veneno, Clériga açafrão com sol, Maga violeta mais a cor do elemento, Paladino azul-cobalto, habilidade de item em bronze.
- **A raridade e o tipo também aparecem na página,** numa moldura colorida feita pelo site. O desenho não depende dela.

### Diagrama (regras)

- **Formato:** largo, 3:1 ou 2:1, fundo de papel creme.
- **Texto:** letra serifada e pesada, em português, exatamente como pedido.
- **Cores:** as das faixas, sempre com o mesmo sentido:
  - vermelho tijolo = Falha ou perigo;
  - laranja = Parcial;
  - amarelo = Sucesso;
  - verde = Crítico ou efeito bom.
- **Conteúdo:** só o que a regra precisa, sem enfeite.

---

## 3. A raridade no desenho do item

O traço é o mesmo em toda raridade. O que muda é a imponência do objeto. Uma espada continua parecendo espada antes de parecer rara.

| Raridade | Material e forma | Ponto de destaque | Brilho |
|---|---|---|---|
| ⚪ **Comum** | ferro, couro e madeira simples e gastos; forma funcional; pode ter remendo | nenhum | nenhum |
| 🔵 **Raro** | bem-feito; um detalhe trabalhado (anéis de latão, couro gravado, uma faixa de cor) | um detalhe pequeno | leve, só no metal |
| 🟣 **Épico** | construção heroica, metal nobre, proporção maior | **uma** gema roxa ou uma parte que brilha por dentro | dentro do objeto |
| 🟠 **Lendário** | silhueta única, que se reconhece mesmo toda preta; ouro nas bordas; poucos detalhes grandes (4 espinhos grandes, nunca 10 pequenos) | um foco forte: cristal, lâmina, runas acesas | dentro do objeto; no máximo 3 faíscas pequenas fora |

**Proibido em qualquer raridade:**
- nuvem, fogo, fumaça ou aura cobrindo o objeto;
- muitos detalhes pequenos;
- círculo de fundo.

---

## 4. Nomes dos arquivos

| Tipo | Pasta | Nome |
|---|---|---|
| Classe | `src/assets/images/classes/` | `guerreiro.png`, `ladina.png`, `clerigo.png`, `maga.png`, `paladino.png` |
| Monstro | `src/assets/images/enemies/` | a chave da ficha em `src/data/enemies.json, campo "image"` (`frente.png`, `chefe_sangue.png`) |
| Habilidade | `src/assets/images/skills/` | o código (`G1.png`, `X4.png`) |
| Item | `src/assets/images/items/` | a chave em `src/data/items.json` (`machado.png`); kit `kit-<classe>-arma.png` e `kit-roupa.png`; consumível pela chave (`pocao.png`) |
| Diagrama | `src/assets/images/diagrams/` | o id da figura na página (`regua-faixas.png`) |

As chaves não mudam quando o nome muda. A lista do que desenhar, com a descrição de cada imagem, é `prompts/images/image-list.json`.

---

## 5. Como rodar o Codex

- **Uma imagem por sessão,** no máximo 4 sessões ao mesmo tempo. O script é `prompts/images/generate.sh`; ele pula o que já existe.
- **Sempre** fechar a entrada do Codex com `< /dev/null`. Sem isso, ele fica parado esperando texto.
- Comando base: `codex exec -s workspace-write -C <pasta> --skip-git-repo-check "<prompt>" < /dev/null`.
- O prompt sempre começa mandando olhar as referências de `prompts/images/references/` e termina com o nome do arquivo.

### Prompt base de ícone

> Antes, olhe as imagens de referência em prompts/images/references/ (ref-icone-*.png): copie exatamente o traço delas. Desenhe com a ferramenta de gerar imagem UM ícone de livro de RPG de mesa: tinta preta grossa com hachura de gravura, cores terrosas chapadas com textura, luz de cima à esquerda, contorno externo preto grosso, fundo transparente, sem círculo, sem moldura, sem texto, quadrado 1:1, objeto ocupando 85–95% do quadro na posição natural dele, legível em 64 px. Raridade {RARIDADE}: {REGRA DA TABELA 3}. Objeto: {DESCRIÇÃO}. Salve como {ARQUIVO}.

### Prompt base de retrato

> Antes, olhe prompts/images/references/ref-retrato-*.png: copie exatamente o traço. Desenhe com a ferramenta de gerar imagem UM retrato quadrado 1:1 para livro de RPG de mesa: um personagem só, corpo inteiro, três quartos, pose de luta, fundo de papel creme com textura leve, sem cenário, só uma sombra simples no chão, sem texto. Tinta preta grossa com hachura, cores terrosas chapadas com textura, luz de cima à esquerda. Personagem: {DESCRIÇÃO}. Salve como {ARQUIVO}.

### Conferir antes de usar

1. Ícone: o fundo é transparente? O objeto se reconhece em 64 px?
2. O traço é igual ao das referências?
3. Não tem texto, círculo ou nuvem?
4. Montar uma folha com `magick montage` e olhar sobre fundo claro e escuro.

# Registro da LP — PROFILTRO, filtração e drenos (LP 01)

Este arquivo registra de onde veio cada coisa e onde a página se afasta do padrão, para o projeto ser retomado sem a conversa que o originou. O briefing do cliente e os originais ficam fora do repositório, que é público.

## Origem

| Campo                | Valor                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| Ficha de execução    | `docs/FICHA-LP.md`, de 22/12/2026, validada por `npm run ficha`                                         |
| Material do cliente  | Briefing organizado da LP 01 (21/12/2026) e pacote de imagens, fora do git                              |
| Padrão               | B2 LP Starter 2.8.0. O briefing cita a 2.9.0, que não existe no starter local nem no remoto             |
| Aprovações pendentes | Liberadas pelo responsável da agência em 22/12/2026: logo Parker, OVR, ACS, tabela OIL-X e "41 anos"    |
| Fora desta execução  | LP 02 a LP 06 (secadores, nitrogênio, ar e gases, vapor culinário e líquidos)                           |
| Publicação           | Vercel, projeto `lp-01-profiltro`; branch `wp-build` gerada pelo GitHub Actions para o plugin WordPress |

## Campanha

| Campo                   | Valor                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Campanha                | 01 Filtração e drenos, grupos Filtração e Drenos                                                                                           |
| Palavra-chave principal | `filtro ar comprimido`, na forma "filtro de ar comprimido": no H1 e no título da aba                                                       |
| Área atendida           | Estado de São Paulo: hero, selo da cotação, texto da cotação e descrição para buscadores                                                   |
| Negativas de oferta     | `campaign.negatives` em `src/data/site.ts`                                                                                                 |
| Claims proibidos        | `campaign.forbidden` em `src/data/site.ts`; o `check:lp` falha se um deles entrar na página                                                |
| Regras de leitura       | Sem certificação não comprovada, sem prazo ou periodicidade fixa e sem case de cliente. O `check:lp` não pega isso: depende de quem revisa |

| Família                | Bloco que responde                    | Situação   |
| ---------------------- | ------------------------------------- | ---------- |
| produto, modelo, marca | vitrine                               | coberta    |
| carvão ativado         | vitrine (OVR e ACS)                   | coberta    |
| reposição              | tabela técnica e código do elemento   | coberta    |
| fornecedor e cotação   | dados para enviar, selos e formulário | coberta    |
| preço                  | nenhum: a página não fala de preço    | **lacuna** |

## Composição

`vitrine · especificacoes · identificar · aplicacoes · perguntas · diferenciais`

A regra automática escolhe um bloco por fase e daria quatro seções: `vitrine`, `identificar`, `aplicacoes` e `diferenciais`. Entraram mais duas:

- `especificacoes`, única que responde à família de reposição;
- `perguntas`, que responde a Compras (prazo) e a Qualidade (contaminantes e classe).

A vitrine vem antes da tabela para cada grupo de anúncio encontrar primeiro o próprio produto. Os demais blocos e o motivo de cada um ficar fora estão em `ficha.json`, campo `fora`.

## Topo da página

Depois da primeira publicação, em 22/12/2026, o responsável enviou uma imagem e pediu o topo igual a ela. Cabeçalho, hero, provas e necessidades seguem essa imagem, mesmo onde ela contraria o padrão B2 ou a copy do briefing.

| Agora                                                                                                  | Antes                                                                                          |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Cabeçalho branco, com slogan e CTA azul                                                                | Navy, com a logo em placa branca                                                               |
| Hero claro, com foto em curva até a borda direita                                                      | Navy em três colunas                                                                           |
| H1 "Filtro de ar comprimido e drenos para a sua indústria"                                             | "… e drenos Parker para a sua indústria" (briefing)                                            |
| Subtítulo "Soluções Parker para filtração de ar comprimido, com seleção técnica para a sua aplicação." | Lista das linhas de produto (briefing)                                                         |
| "Atendimento B2B para indústrias" abaixo dos botões                                                    | Etiqueta "Atendimento B2B" e aviso de que não atende uso residencial nem automotivo (briefing) |
| Cinco cards em "O que você precisa resolver?", que abrem a cotação com o produto já escolhido          | Seletor dentro do card do chat                                                                 |
| Chat do WordPress abaixo dos cards                                                                     | Na coluna direita do hero                                                                      |

Três pontos não copiam a imagem, de propósito:

- "apliicação" virou "aplicação";
- a logo mantém as cores do arquivo do cliente;
- os produtos são as fotos reais, porque os rótulos da imagem estavam deformados.

O topo usa `--container-top` (1440 px), mais largo que as seções. Os produtos ficam em camada separada do ambiente para nunca serem cortados.

## Vitrine

No mesmo dia, o responsável enviou a imagem da vitrine. Vale a mesma regra do topo: a imagem prevalece sobre o padrão e sobre o briefing.

| Agora                                                               | Antes                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------- |
| Três colunas, com a foto à esquerda do texto; uma coluna no celular | Cinco cards por linha; trilho horizontal com setas no celular |
| O grupo Drenos Hyperdrain entra como card azul, que abre a cotação  | Cabeçalho com nome, frase e logo                              |
| Sem a logo Parker domnick hunter                                    | Logo ao lado do nome de cada grupo (briefing)                 |
| Título maior e detalhes em azul                                     | Detalhes em laranja                                           |

A imagem termina no card azul e não mostra os três drenos. Eles seguem na linha de baixo, no mesmo estilo, porque são um dos dois grupos de anúncio. A âncora `#drenos` para no primeiro deles. As fotos são as reais, e não as redesenhadas da imagem.

O título usa `accent="blue"` em `SectionHeader` e `Eyebrow`.

### Alterações de 29/12/2026

O cliente pediu três mudanças, com foto e vídeo enviados por ele:

| Onde              | Agora                                                                                                   | Antes                          |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Ao lado do título | Vídeo da Parker: instalação do OIL-X e troca do elemento                                                | Malha de pontos e linhas       |
| Card azul         | "Elementos Coalescentes: para todos os modelos Parker domnick hunter", com a foto dos elementos na base | "Drenos Hyperdrain"            |
| Foto do topo      | Filtros, drenos e fileira de elementos                                                                  | Filtros e drenos dos catálogos |

- O vídeo não tem som, começa quando aparece na tela e repete. Só é baixado nessa hora. Quem pausa não o vê voltar sozinho, e quem pede menos movimento no sistema vê só a capa.
- As duas fotos vieram com fundo cinza. Foram recortadas, e o chão do ambiente do topo subiu para a fileira de elementos ficar apoiada nele.
- O card novo preenche "Elementos coalescentes" no "Interesse". "Drenos Hyperdrain" continua na lista, pelo card "Drenar o condensado" do topo.
- Os textos dentro do vídeo estão em inglês.

## Tabela e dados para a cotação

Também em 22/12/2026, outra imagem juntou a tabela técnica e o painel de dados em um bloco só. Vale a mesma regra: a imagem prevalece.

| Agora                                                                                  | Antes                                  |
| -------------------------------------------------------------------------------------- | -------------------------------------- |
| Tabela à esquerda e painel à direita, com a mesma altura; empilhados abaixo de 1024 px | Duas seções, uma abaixo da outra       |
| Etiqueta, parte do título e botão em azul (`accent="tag"` e `highlight`)               | Detalhes e botão em laranja            |
| Dados do painel em lista, com ícones novos                                             | Seis colunas, com ícone acima do texto |
| Botão branco no painel                                                                 | Botão laranja                          |

`SpecSupportStage.astro` faz o fundo e as duas colunas. As seções continuam separadas dentro dele, para `#especificacoes` e `#identificar` seguirem valendo como sitelinks.

A faixa branca vazia que a imagem mostra antes da observação da tabela não entrou: as linhas ocupam toda a altura.

## Aplicações e perguntas

A imagem seguinte, do mesmo dia, traz as duas seções no fundo branco. Vale a mesma regra: a imagem prevalece.

| Agora                                                                                           | Antes                                             |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Dois cards por linha, com a foto à esquerda e o número em azul; no celular, a foto fica em cima | Quatro cards por linha, com o número sobre a foto |
| Fotos em 1200×660 (20:11)                                                                       | Fotos em 1200×900 (4:3)                           |
| Perguntas em um painel azul-claro, com divisória entre o título e a lista                       | Sobre o fundo cinza, sem painel                   |
| Etiqueta com pontos, parte do título e botão em azul (`accent="dots"` e botão `electric`)       | Detalhes e botão em laranja                       |

Três pontos não copiam a imagem, de propósito:

- "saïda" continua "saída";
- os produtos são as fotos reais, com a marca Parker, que a imagem apagou;
- o risco claro sobre o botão das perguntas não entrou.

As ondas da base se dissolvem antes da emenda com os diferenciais. Na imagem elas terminam retas, porque a seção seguinte não aparece.

## Diferenciais

Ainda em 22/12/2026, a imagem dos diferenciais trocou o bloco navy por fundo claro. Vale a mesma regra: a imagem prevalece.

| Agora                                                                          | Antes                                                             |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Fundo claro, com a foto em curva até a borda direita e formas azuis atrás dela | Bloco navy em largura total                                       |
| Cinco diferenciais em uma faixa, separados por linhas; em lista no celular     | Cinco cards sobre a base do bloco; carrossel com setas no celular |
| Detalhes e botão em azul (botão `cobalt`)                                      | Detalhes e botão em laranja                                       |

Os produtos são as fotos reais: a imagem deformou o rótulo do filtro e trocou o dreno da base por uma rosca. A foto tem duas camadas, como a do topo, para o filtro nunca ser cortado: `cenario.jpg` é o ambiente e `pessoa.png` são os produtos, com sombra e reflexo.

## Cotação e rodapé

A última imagem de 22/12/2026 fecha a página. Vale a mesma regra: a imagem prevalece.

| Agora                                                                                                      | Antes                             |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Texto à esquerda, em painel azul de lado inclinado que sai pela borda da tela; empilhado abaixo de 1024 px | Texto à direita, sobre fundo navy |
| Formulário e nota de LGPD em um cartão branco                                                              | Nota abaixo do cartão             |
| Botão de envio azul                                                                                        | Botão laranja                     |
| Rodapé liso, com texto maior e o alfinete em laranja                                                       | Rodapé com textura e texto menor  |

Dois erros de escrita da imagem não entraram: "Moutran" continua "Moutram", como no briefing, no site do cliente e nos Correios, e "Líquídos" continua "Líquidos".

No WordPress, o formulário do plugin entra dentro do cartão branco. Se ele trouxer fundo ou borda próprios, desligue no plugin, para não ficar um cartão dentro do outro.

## Emendas entre as seções

Também em 22/12/2026, o responsável pediu as divisórias arredondadas, com uma imagem de referência. Cada seção termina com os cantos de baixo em curva (88 px em uma tela de 1900 px, 36 px no celular), e a seguinte sobe por trás dela para o fundo aparecer nos cantos.

Valem para as sete emendas visíveis: topo, provas, vitrine, tabela, perguntas, foto dos diferenciais e cotação. Onde o fundo é o mesmo dos dois lados não há divisória, e o cabeçalho continua reto porque fica fixo na rolagem.

Para criar outra: `seam-end` e um `z-index` maior na seção de cima; `seam-start` na de baixo. O raio é o `--spacing-seam`, em `src/styles/global.css`.

## Desvios do padrão

Pedidos pelo briefing:

| Onde                      | O que mudou                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------- |
| `Button`, `Header`, cards | CTA é link para `#cotacao`, e não `<button class="btn-slave-whats">`: nenhum botão leva ao WhatsApp |
| `QuoteForm.astro`         | Sem o botão "Chamar no WhatsApp". O `scripts/check-lp.mjs` confere o desenho novo da seção          |
| CTA secundário            | "Enviar código do elemento", no lugar de "Identifique seu produto"                                  |

Correções e ajustes de layout:

| Onde                      | O que mudou                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `WhyBrand.astro`          | **Defeito da biblioteca:** falta `data-why` na raiz, e as setas do celular não respondem. Aqui a seção foi redesenhada e não tem mais setas            |
| `Layout.astro`            | **Defeito do template:** o preload da foto do hero pedia WebP e o navegador usava AVIF, baixando duas vezes. Imagem de compartilhamento própria        |
| `SpecTable.astro`         | Continua tabela no celular. Em cards, as 10 linhas viravam 40 e o código do elemento saía cortado                                                      |
| `scripts/ficha.mjs`       | **Defeito do template:** recusava ícones com hífen no nome, como `arrow-right`                                                                         |
| `data/icons.ts`           | No ícone `sliders`, as linhas param na borda dos círculos, em vez de atravessá-los. `sliders-wide` e `factory-chimney` são novos, da imagem da cotação |
| `Footer`                  | Visual da imagem. Em uma linha só a partir de 1280 px, para nada estourar                                                                              |
| `diferenciais/pessoa.png` | Produto em corte e elementos filtrantes, no lugar da pessoa recortada: não há foto de equipe no material                                               |

### Chat e formulário na Vercel

Os dois shortcodes dependem do plugin de atendimento do WordPress. Na Vercel ele não roda, e o visitante veria o texto do shortcode. Por isso `src/pages/index.astro` escolhe pela variável `VERCEL`, que só existe na build da Vercel:

| Build                       | Chat, abaixo dos cards do topo    | Seção de cotação                               |
| --------------------------- | --------------------------------- | ---------------------------------------------- |
| Vercel                      | Nada                              | `provisorio/FormCotacao.astro` + `api/lead.js` |
| Qualquer outra (`wp-build`) | `[atendimento_chat id="default"]` | `[atendimento_form id="default-form"]`         |

Os valores dos shortcodes são os padrões do plugin: o briefing não informou outros.

## Imagens

| Arquivo em `src/assets`                   | Origem                                                                                                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vitrine/produto-1, 2, 3, 5, 6, 7, 8.png` | Pacote do cliente, recortadas rente: WS, OIL-X pré e pós, ACS, CDV, HDE-X e HDF                                                                   |
| `vitrine/produto-4.png` (OVR)             | Catálogo Parker OIL-X publicado no site da PROFILTRO, recortado. O pacote não trazia foto do OVR                                                  |
| `LOGO.png`                                | Catálogo em PDF do site da PROFILTRO, em resolução maior que a do pacote, recortado rente                                                         |
| `heroBg.jpg`                              | **Ilustrativa:** ambiente da imagem de referência do topo, sem os produtos e os textos, com o chão mais alto                                      |
| `heroProdutos.png`                        | Foto enviada pelo cliente em 29/12/2026, recortada, com a sombra e o reflexo originais                                                            |
| `vitrine/elementos.png`                   | Foto dos elementos enviada pelo cliente em 29/12/2026, recortada                                                                                  |
| `vitrine/instalacao-oil-x.mp4` e `.jpg`   | Animação da Parker enviada pelo cliente em 29/12/2026 (640×360, 2min08), recomprimida, e um quadro dela como capa                                 |
| `aplicacoes/aplicacao-1, 2, 4.png`        | **Montagem:** WS, OIL-X e secador, HDE-X e HDF dos catálogos do site da PROFILTRO, com sombra, sobre o ambiente desfocado da imagem de referência |
| `aplicacoes/aplicacao-3.png`              | Foto de linha de envase do site da PROFILTRO, só recortada                                                                                        |
| `diferenciais/cenario.jpg`                | **Ilustrativa:** ambiente da imagem de referência dos diferenciais, sem os produtos                                                               |
| `diferenciais/pessoa.png`                 | **Montagem:** OIL-X em corte e elementos, dos catálogos do site, com sombra e reflexo                                                             |
| `og.jpg`                                  | Imagem de compartilhamento, com a mesma arte e o mesmo título do topo                                                                             |

As montagens são ilustrativas: não mostram uma instalação da PROFILTRO. Troque pelas fotos reais quando o cliente enviar.

## Conflitos com o padrão

| O que o material pedia                                   | O que entrou no lugar                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| CTA "Solicitar avaliação técnica" e "Enviar solicitação" | "Solicite sua cotação", o vocabulário do padrão                  |
| Formulário com campos definidos na página                | Shortcode no WordPress; na Vercel, o provisório com esses campos |
| Telefone, e-mail e WhatsApp no bloco do formulário       | Nada: não entram na página                                       |
| Navegação por âncoras                                    | Sem menu; as âncoras existem só para sitelinks                   |
| Ficha técnica para baixar                                | Nada: não há bloco de download no padrão                         |

## Pendências

| O que falta                                                                                            | Quem resolve      |
| ------------------------------------------------------------------------------------------------------ | ----------------- |
| **Destino dos leads** (plugin no WordPress ou `LEAD_WEBHOOK_URL` na Vercel)                            | agência           |
| Valores dos shortcodes de chat e formulário                                                            | agência           |
| Domínio e URL final (`site.url` ainda é o endereço da Vercel)                                          | cliente           |
| Medição: `PUBLIC_GTM_ID` na Vercel                                                                     | agência           |
| Pergunta sobre preço, família sem resposta na página                                                   | cliente e agência |
| Documento de autorização de uso da marca Parker                                                        | cliente           |
| Fichas OIL-X vigentes (as usadas são de 2021) e o tamanho mais vendido                                 | cliente           |
| Fotos reais de aplicação e de instalação, vetor da logo e confirmação do CEP (nos Correios, 13208-360) | cliente           |

## Estado da entrega

- [x] Todas as imagens entregues (três cenas, os produtos do topo e os dos diferenciais são montagens)
- [x] `check:lp`, lint, prettier, tipos e as duas builds passam em 22/12/2026
- [x] Padrão B2 versão `2.8.0`
- [ ] Destino dos leads configurado

Aviso aceito no `check:lp`: a nota da tabela tem 108 caracteres (texto exato do briefing).

`npm run ficha` e `npm run verify` usam a biblioteca `LP-STARTER-B2`, que não acompanha este repositório. Sem ela, rode as etapas do CI: `check:lp`, `lint`, `format:check` e `build`.

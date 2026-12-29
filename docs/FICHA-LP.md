```yaml
ficha: 1
padrao: 2.8.0
cliente: PROFILTRO
produto: Filtração e drenos
data: 2026-12-22

site:
  brand: Profiltro Microfiltração de Gases e Líquidos
  brandShort: PROFILTRO
  product: Filtros e drenos para ar comprimido
  context: especificação, compra e reposição
  url: https://lp-01-profiltro.vercel.app/
  address: Av. Dr. Paulo Moutram, 333 - Jardim Paulista I, Jundiaí - SP
  privacyUrl: https://www.profiltro.com.br/politica-privacidade-br
  whatsapp: ''
  shortcodes:
    chat: '[atendimento_chat id="default"]'
    form: '[atendimento_form id="default-form"]'

campanha:
  mainKeyword: filtro ar comprimido
  negatives:
    - purificador doméstico
    - filtro torneira
    - ar condicionado residencial
    - filtro cabine carro
    - filtro óleo motor
    - compressor portátil
    - compressor odontológico
    - filtro piscina
  forbidden:
    - exclusivo
    - exclusiva
    - distribuidor autorizado
    - distribuidora autorizada
    - representante oficial
    - garantia de 10 anos
    - vida útil de 12 meses
    - garantia de vida útil
    - mais de 99% da água condensada
    - 35 anos
    - atendem a todos os requisitos das normas internacionais
  areaAtendida: estado de São Paulo
  onde: provas do topo, selo da cotação e texto da cotação
  familias:
    - nome: produto
      termos:
        [
          filtro ar comprimido,
          filtro coalescente Parker,
          dreno ar comprimido,
          dreno automático condensado,
        ]
      responde: vitrine
    - nome: modelo
      termos: [OIL-X filtro, separador condensado WS, Hyperdrain, dreno eletrônico perda zero]
      responde: vitrine
    - nome: aplicacao
      termos: [filtro carvão ativado ar comprimido]
      responde: vitrine
    - nome: reposicao
      termos: [elemento filtrante Parker]
      responde: especificacoes
    - nome: marca
      termos: [filtro coalescente Parker, dreno Parker, elemento filtrante Parker]
      responde: vitrine
    - nome: cotacao
      termos: [variantes com fornecedor, variantes com cotação]
      responde: identificar
    - nome: preco
      termos: [variantes com preço]
      responde: null

publico: [Manutenção e PCM, Utilidades, Engenharia de processos, Qualidade, Compras]

marcas:
  usarLogos: false
  nomes: [Parker Hannifin, domnick hunter]
  autorizacao: informada pelo usuário (o cliente tem autorização); documento ainda não anexado

tokens:
  padrao: true

conteudo:
  title: Filtro de ar comprimido e drenos Parker | PROFILTRO
  description: Filtro de ar comprimido Parker OIL-X, separador WS, carvão ativado e drenos Hyperdrain. Seleção técnica e cotação para indústrias de todo o estado de SP.
  hero:
    eyebrow: Filtração industrial em Jundiaí, SP
    title: Filtro de ar comprimido e drenos para a sua indústria
    text: Soluções Parker para filtração de ar comprimido, com seleção técnica para a sua aplicação.
    publico: Atendimento B2B para indústrias
    points:
      - icon: clock
        line1: 41 anos de
        line2: experiência acumulada
      - icon: layers
        line1: Soluções Parker
        line2: OIL-X e Hyperdrain
      - icon: pin
        line1: Atendimento em
        line2: todo o estado de SP
    ctaSecundario: Enviar código do elemento
    necessidades:
      titulo: O que você precisa resolver?
      cartoes:
        - texto: Água condensada na linha
          interesse: Separador de condensado WS
        - texto: Óleo, água e partículas
          interesse: OIL-X pré-filtros
        - texto: Vapor de óleo
          interesse: OVR carvão ativado
        - texto: Drenar o condensado
          interesse: Drenos Hyperdrain
        - texto: Repor elemento filtrante
          interesse: Reposição de elemento filtrante
  quote:
    eyebrow: Solicite sua cotação
    title: Informe os dados da aplicação e solicite uma cotação técnica.
    text: Atendimento B2B para especificação e reposição conforme a necessidade, em todo o estado de São Paulo.
    trust:
      - icon: sliders
        label: Seleção técnica
      - icon: factory
        label: Atendimento B2B
      - icon: pin
        label: Atendimento em todo o estado de SP

blocos:
  vitrine:
    veredicto: completo
    responde: [produto, modelo, aplicacao, marca]
    papeis: [Técnicos, Manutenção, Utilidades]
    eyebrow: Soluções Parker
    title: Filtros e drenos Parker para ar comprimido
    text: Separadores, filtros coalescentes, carvão ativado e drenos de condensado para tratar o ar da saída do compressor ao ponto de uso.
    groups:
      - id: oil-x
        label: Filtração OIL-X
        text: Controle de óleo, água e partículas conforme a aplicação.
      - id: elementos
        label: Elementos Coalescentes
        text: Para todos os modelos Parker domnick hunter.
      - id: hyperdrain
        label: Drenos Hyperdrain
        text: Drenagem de condensado conforme a instalação.
    items:
      - id: ws
        group: oil-x
        title: Separador de condensado WS
        description: Separa líquidos a granel e protege secadores e filtros seguintes.
        photo: Separadores de condensado Parker WS em cinco tamanhos
      - id: oil-x-pre
        group: oil-x
        title: OIL-X pré-filtros
        description: 'Coalescência AO/AA: reduz aerossóis de óleo, água e partículas.'
        photo: Filtros coalescentes Parker OIL-X em cinco tamanhos
      - id: oil-x-pos
        group: oil-x
        title: OIL-X pós-filtros
        description: Reduzem partículas secas conforme o grau e a configuração.
        photo: Filtro Parker OIL-X em corte, com o elemento filtrante à mostra
      - id: ovr
        group: oil-x
        title: OVR carvão ativado
        description: Reduz vapores de óleo; exige pré-filtração antes do elemento.
        photo: Filtro de carvão ativado Parker OVR em torre
      - id: acs
        group: oil-x
        title: OIL-X ACS carvão ativado
        description: Carvão ativado para tratamento complementar do vapor de óleo.
        photo: Filtros de carvão ativado Parker OIL-X ACS
      - id: cdv
        group: hyperdrain
        title: CDV dreno temporizado
        description: Dreno compacto com filtro de aço inox e válvula manual de série.
        photo: Dreno temporizado Parker CDV
      - id: hde-x
        group: hyperdrain
        title: HDE-X dreno eletrônico
        description: Perda zero de ar, sem programação nem calibração, com alarme.
        photo: Drenos eletrônicos Parker HDE-X em quatro tamanhos
      - id: hdf
        group: hyperdrain
        title: HDF dreno mecânico
        description: Dreno de boia com perda zero de ar; dispensa energia elétrica.
        photo: Dreno mecânico de boia Parker HDF

  especificacoes:
    veredicto: completo
    responde: [modelo, reposicao]
    papeis: [Engenharia, Manutenção, Utilidades, Compras]
    eyebrow: Consulte modelos Parker
    title: Filtros OIL-X por vazão e conexão
    text: 'Pressão máxima: 16 bar g com dreno flutuante ou 20 bar g com dreno manual. Temperatura: de 2 °C a 65 °C com dreno flutuante, ou até 80 °C com dreno manual.'
    columns: [Modelo, Conexão, Vazão (m³/h), Elemento de reposição (grau AA)]
    noteIcon: info
    note: Vazões para operação a 7 bar g, com referência a 20 °C. Outros tamanhos, graus e configurações sob consulta.
    rows:
      - id: px010
        cells: [PX010, '1/4" a 1/2"', '36', P010AA]
        highlight: false
      - id: px015
        cells: [PX015, '3/8" a 1/2"', '72', P015AA]
        highlight: false
      - id: px020
        cells: [PX020, '1/2" a 3/4"', '108', P020AA]
        highlight: false
      - id: px025
        cells: [PX025, '3/4" a 1"', '216', P025AA]
        highlight: false
      - id: px030
        cells: [PX030, '1" a 1 1/2"', '396', P030AA]
        highlight: false
      - id: px035
        cells: [PX035, '1 1/2"', '576', P035AA]
        highlight: false
      - id: px040
        cells: [PX040, '2"', '792', P040AA]
        highlight: false
      - id: px045
        cells: [PX045, '2" a 2 1/2"', '1.188', P045AA]
        highlight: false
      - id: px050
        cells: [PX050, '2 1/2"', '1.548', P050AA]
        highlight: false
      - id: px055
        cells: [PX055, '2 1/2" a 3"', '2.232', P055AA]
        highlight: false

  identificar:
    veredicto: completo
    responde: [cotacao, reposicao]
    papeis: [Engenharia, Compras]
    eyebrow: Suporte à especificação
    title: Quais dados enviar para a cotação?
    microcopy: Atendimento B2B para especificação e reposição.
    text: Envie os parâmetros da aplicação ou o código do elemento atual. A seleção técnica parte desses dados.
    items:
      - icon: arrow-right
        label: Vazão
        hint: em m³/h ou cfm
      - icon: gauge
        label: Pressão
        hint: de operação, em bar g
      - icon: particles
        label: Contaminantes
        hint: óleo, água ou partículas
      - icon: layers
        label: Classe requerida
        hint: pela ISO 8573-1
      - icon: droplet
        label: Condensado
        hint: tipo e volume na rede
      - icon: barcode
        label: Código do elemento
        hint: do filtro ou dreno atual

  aplicacoes:
    veredicto: completo
    responde: [aplicacao]
    papeis: [Utilidades, Engenharia]
    eyebrow: Seleção para seu processo
    title: Onde tratar o ar comprimido
    text: Cada ponto da rede pede um tratamento, da saída do compressor até onde o ar chega ao processo.
    items:
      - id: saida-compressor
        label: Saída do compressor
        description: Separação do condensado após o pós-resfriador, antes da rede.
        photo: Separadores de condensado Parker WS, roscados e flangeado
      - id: protecao-secadores
        label: Proteção de secadores
        description: Pré-filtração que protege secadores de óleo e partículas.
        photo: Filtros Parker OIL-X ao lado de um secador de ar comprimido
      - id: pontos-de-uso
        label: Ar em pontos de uso
        description: Pós-filtração e carvão ativado onde o ar chega ao processo.
        photo: Linha de envase com garrafas presas por garras
      - id: drenagem
        label: Drenagem de filtros e secadores
        description: Remoção do condensado em filtros, secadores e reservatórios.
        photo: Drenos de condensado Parker HDE-X e HDF

  perguntas:
    veredicto: completo
    responde: [cotacao]
    papeis: [Compras, Engenharia, Qualidade]
    eyebrow: Perguntas frequentes
    title: Dúvidas antes de pedir a cotação
    text: O que considerar para especificar, comprar e acompanhar um filtro de ar comprimido.
    items:
      - id: qual-filtro
        question: Qual filtro eu preciso?
        answer: Depende da qualidade de ar requerida e das condições de entrada. Envie vazão, pressão e contaminantes para a avaliação técnica.
      - id: prazo
        question: Qual o prazo de entrega?
        answer: Consulte disponibilidade e configuração com a equipe.
      - id: contaminantes
        question: Quais contaminantes devo considerar?
        answer: Partículas, água e óleo, conforme as condições do sistema. A ISO 8573-1 classifica a pureza, e a classe sai da análise de risco de cada ponto de uso.
      - id: desempenho
        question: Como acompanhar o desempenho do filtro?
        answer: Registre o diferencial de pressão, o ponto de orvalho e a manutenção, e revise a especificação quando o processo mudar.

  diferenciais:
    veredicto: completo
    responde: [marca, produto]
    papeis: [Diretoria, Qualidade, Utilidades]
    eyebrow: Por que a PROFILTRO
    titleLines: [Condensado não pode, chegar ao processo.]
    text: A água condensada causa corrosão da tubulação e danos a válvulas, cilindros e ferramentas pneumáticas. Óleo, água e partículas podem afetar equipamentos e processos.
    reasons:
      - icon: clock
        title: Experiência acumulada
        description: 41 anos de experiência na seleção de soluções.
      - icon: sliders
        title: Seleção técnica
        description: Dimensionamento pela vazão e pela pressão de operação.
      - icon: bolt
        title: Menor perda de carga
        description: Pressão diferencial baixa reduz o consumo de energia.
      - icon: check
        title: Desempenho ensaiado
        description: Coalescência testada pela ISO 12500-1 e ISO 8573.
      - icon: droplet
        title: Drenagem sem perda
        description: Drenos HDE-X e HDF com perda zero de ar.

  linhas:
    veredicto: nao-se-aplica
    falta: a vitrine de 8 itens responde às mesmas famílias, e as duas seções competem entre si

  situacoes:
    veredicto: insuficiente
    falta: o material não descreve situações de compra reativa

  processo:
    veredicto: nao-se-aplica
    falta: o apoio aceita um só bloco navy e "identificar" está completo; as 4 etapas ainda dependem de o cliente confirmar o processo

  segmentos:
    veredicto: insuficiente
    falta: os setores do briefing são hipótese de mercado, sem equipamento por setor e sem foto

  clientes:
    veredicto: insuficiente
    falta: nenhuma logo de cliente autorizada e só um número com fonte

  escopo:
    veredicto: nao-se-aplica
    falta: a oferta não é consolidação de compras de itens diferentes

assets:
  pendentes: []

conflitos:
  - pede: CTA "Solicitar avaliação técnica" e "Enviar solicitação"
    regra: todo CTA usa o vocabulário padrão
  - pede: formulário com campos definidos na página
    regra: formulário é sempre o shortcode do plugin de atendimento
  - pede: telefone, e-mail e WhatsApp no bloco do formulário
    regra: não entram na página
  - pede: navegação por âncoras
    regra: sem menu; as âncoras existem só como IDs de seção para os sitelinks
  - pede: ficha técnica para baixar na página
    regra: não há bloco de download no padrão

naoAplicado:
  - telefone, WhatsApp e e-mail comercial
  - verba, horários e metas da campanha
  - vídeos do fabricante, artigos e texto institucional
```

# Ficha de execução: PROFILTRO, filtração e drenos (LP 01)

## O que foi decidido

LP de produto para a campanha "01 Filtração e drenos", grupos Filtração e Drenos, com a palavra-chave `filtro ar comprimido` no H1 e no título da aba. A campanha roda só no estado de São Paulo, e a página diz isso nas provas do topo, no selo e no texto da cotação.

O topo e a vitrine seguem as imagens enviadas pelo responsável em 22/12/2026, que prevalecem sobre o briefing nesses trechos. A logo Parker saiu da vitrine por isso. Ver `docs/BRIEFING.md`, "Topo da página" e "Vitrine".

A fase de oferta usa dois blocos: a vitrine com os 8 itens nos 2 grupos e a tabela técnica do OIL-X. A regra automática escolheria só um por fase; os dois entram porque a tabela é a única que responde à família de reposição. O mesmo vale para a autoridade, com perguntas frequentes e diferenciais.

## Regras do briefing que não são um termo pesquisável

O `check:lp` só confere palavras. Estas três regras dependem de leitura:

- não afirmar certificação sem comprovação;
- não prometer prazo de entrega nem periodicidade fixa;
- não citar case ou cliente sem autorização.

"Garantia de 10 anos" só poderia aparecer com a condição (carcaça fundida, sob uso recomendado). A página não usa.

## Pendências

| O que falta                                                                    | Quem resolve      |
| ------------------------------------------------------------------------------ | ----------------- |
| Domínio e URL final da LP                                                      | cliente           |
| Valores dos shortcodes de chat e formulário (a ficha usa os padrões do plugin) | agência           |
| Documento de autorização de uso da marca Parker                                | cliente           |
| CEP do endereço                                                                | cliente           |
| Revisão vigente das fichas OIL-X e o tamanho mais vendido                      | cliente           |
| Fotos próprias de aplicação e banner em instalação real                        | cliente           |
| Vetor da logo PROFILTRO                                                        | cliente           |
| Pergunta sobre preço (família sem resposta na página)                          | cliente e agência |

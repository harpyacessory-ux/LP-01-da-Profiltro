/**
 * Dados da seção "Tabela técnica" (biblioteca B2, fase: oferta).
 *
 * Para quando a oferta se distingue por número, não por foto: medidas, faixas de
 * pressão, potências, bitolas. 3 a 5 colunas e 4 a 10 linhas — acima disso a
 * tabela deixa de ser argumento de venda e passa a ser catálogo, que é PDF.
 *
 * `cells` de cada linha precisa ter exactamente o mesmo tamanho de `columns`.
 */
import type { IconName } from '@data/icons'

export interface SpecRow {
  id: string
  cells: readonly string[]
  /**
   * Linha destacada (a mais vendida, a mais pedida). No máximo uma por tabela.
   * Informe sempre (true/false): com `as const`, campo ausente sai do tipo.
   */
  highlight: boolean
}

export const specs = {
  eyebrow: 'Consulte modelos Parker',
  title: 'Filtros OIL-X por vazão e conexão',
  /** Trecho do título em azul. */
  titleHighlight: 'por vazão e conexão',
  text: 'Pressão máxima: 16\u00a0bar\u00a0g com dreno flutuante ou 20\u00a0bar\u00a0g com dreno manual. Temperatura: de 2\u00a0°C a 65\u00a0°C com dreno flutuante, ou até 80\u00a0°C com dreno manual.',
  columns: ['Modelo', 'Conexão', 'Vazão (m³/h)', 'Elemento de reposição (grau\u00a0AA)'],
  rows: [
    { id: 'px010', cells: ['PX010', '1/4" a 1/2"', '36', 'P010AA'], highlight: false },
    { id: 'px015', cells: ['PX015', '3/8" a 1/2"', '72', 'P015AA'], highlight: false },
    { id: 'px020', cells: ['PX020', '1/2" a 3/4"', '108', 'P020AA'], highlight: false },
    { id: 'px025', cells: ['PX025', '3/4" a 1"', '216', 'P025AA'], highlight: false },
    { id: 'px030', cells: ['PX030', '1" a 1 1/2"', '396', 'P030AA'], highlight: false },
    { id: 'px035', cells: ['PX035', '1 1/2"', '576', 'P035AA'], highlight: false },
    { id: 'px040', cells: ['PX040', '2"', '792', 'P040AA'], highlight: false },
    { id: 'px045', cells: ['PX045', '2" a 2 1/2"', '1.188', 'P045AA'], highlight: false },
    { id: 'px050', cells: ['PX050', '2 1/2"', '1.548', 'P050AA'], highlight: false },
    { id: 'px055', cells: ['PX055', '2 1/2" a 3"', '2.232', 'P055AA'], highlight: false },
  ],
  /** Rodapé da tabela: onde vai o que não cabe em célula. */
  note: 'Vazões para operação a 7\u00a0bar\u00a0g, com referência a 20\u00a0°C. Outros tamanhos, graus e configurações sob consulta.',
  /** Ícone do rodapé. */
  noteIcon: 'info' satisfies IconName,
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  columns: readonly string[]
  rows: readonly SpecRow[]
  note: string
  noteIcon: IconName
}

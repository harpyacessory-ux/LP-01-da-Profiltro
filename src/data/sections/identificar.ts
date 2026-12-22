/**
 * Dados da seção "Painel de apoio" (biblioteca B2, fase: apoio).
 *
 * Painel navy com 6 dados que o visitante pode enviar sem ter a especificação em
 * mãos. São 6 exatos: é o que deixa o painel da altura da tabela ao lado, e a lista
 * fecha em 2 colunas no tablet.
 */
import type { IconName } from '@data/icons'

export interface SupportItem {
  icon: IconName
  label: string
  hint: string
}

export const supportPanel = {
  eyebrow: 'Suporte à especificação',
  title: 'Quais dados enviar para a cotação?',
  text: 'Envie os parâmetros da aplicação ou o código do elemento atual. A seleção técnica parte desses dados.',
  microcopy: 'Atendimento B2B para especificação e reposição.',
  items: [
    { icon: 'arrow-right', label: 'Vazão', hint: 'em m³/h ou cfm' },
    { icon: 'gauge', label: 'Pressão', hint: 'de operação, em bar\u00a0g' },
    { icon: 'particles', label: 'Contaminantes', hint: 'óleo, água ou partículas' },
    { icon: 'layers', label: 'Classe requerida', hint: 'pela ISO\u00a08573-1' },
    { icon: 'droplet', label: 'Condensado', hint: 'tipo e volume na rede' },
    { icon: 'barcode', label: 'Código do elemento', hint: 'do filtro ou dreno atual' },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  microcopy: string
  items: readonly [SupportItem, SupportItem, SupportItem, SupportItem, SupportItem, SupportItem]
}

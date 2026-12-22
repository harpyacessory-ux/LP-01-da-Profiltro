/**
 * Dados da seção "Vitrine de produtos" (biblioteca B2, fase: oferta).
 *
 * De 6 a 24 itens com foto e nome. `description` é tudo ou nada: ou todos os
 * itens têm a frase, ou nenhum tem — o componente recusa a mistura no build.
 *
 * `groups` vazio deixa a vitrine em grade. Com grupos, cada um vira uma
 * prateleira própria, com a logo (ou o nome) no cabeçalho.
 */
import type { Photo } from '@data/types'

import produto1 from '@assets/vitrine/produto-1.png'
import produto2 from '@assets/vitrine/produto-2.png'
import produto3 from '@assets/vitrine/produto-3.png'
import produto4 from '@assets/vitrine/produto-4.png'
import produto5 from '@assets/vitrine/produto-5.png'
import produto6 from '@assets/vitrine/produto-6.png'
import produto7 from '@assets/vitrine/produto-7.png'
import produto8 from '@assets/vitrine/produto-8.png'
import marca1 from '@assets/vitrine/marca-1.png'

/** Marca, linha ou família. `logo` é opcional: sem ela, vale o nome. */
export interface ShowcaseGroup {
  id: string
  label: string
  /** Frase curta sob o nome do grupo. */
  text: string
  /** Âncora da prateleira, para sitelinks e URL final por grupo de anúncio. */
  anchor: string
  logo: Photo | null
}

export interface ShowcaseItem {
  id: string
  /** id de um grupo de `groups`, ou '' quando a vitrine não é agrupada. */
  group: string
  title: string
  /** 1 frase, 50–90 caracteres. '' quando a vitrine é só foto e nome. */
  description: string
  photo: Photo
}

export const showcase = {
  eyebrow: 'Soluções Parker',
  title: 'Filtros e drenos Parker para ar comprimido',
  text: 'Separadores, filtros coalescentes, carvão ativado e drenos de condensado para tratar o ar da saída do compressor ao ponto de uso.',
  groups: [
    {
      id: 'oil-x',
      label: 'Filtração OIL-X',
      text: 'Controle de óleo, água e partículas conforme a aplicação.',
      anchor: 'filtracao',
      logo: { src: marca1, alt: 'Parker domnick hunter' },
    },
    {
      id: 'hyperdrain',
      label: 'Drenos Hyperdrain',
      text: 'Drenagem de condensado conforme a instalação.',
      anchor: 'drenos',
      logo: { src: marca1, alt: 'Parker domnick hunter' },
    },
  ],
  items: [
    {
      id: 'ws',
      group: 'oil-x',
      title: 'Separador de condensado WS',
      description: 'Separa líquidos a granel e protege secadores e filtros seguintes.',
      photo: { src: produto1, alt: 'Separadores de condensado Parker WS em cinco tamanhos' },
    },
    {
      id: 'oil-x-pre',
      group: 'oil-x',
      title: 'OIL-X pré-filtros',
      description: 'Coalescência AO/AA: reduz aerossóis de óleo, água e partículas.',
      photo: { src: produto2, alt: 'Filtros coalescentes Parker OIL-X em cinco tamanhos' },
    },
    {
      id: 'oil-x-pos',
      group: 'oil-x',
      title: 'OIL-X pós-filtros',
      description: 'Reduzem partículas secas conforme o grau e a configuração.',
      photo: {
        src: produto3,
        alt: 'Filtro Parker OIL-X em corte, com o elemento filtrante à mostra',
      },
    },
    {
      id: 'ovr',
      group: 'oil-x',
      title: 'OVR carvão ativado',
      description: 'Reduz vapores de óleo; exige pré-filtração antes do elemento.',
      photo: { src: produto4, alt: 'Filtro de carvão ativado Parker OVR em torre' },
    },
    {
      id: 'acs',
      group: 'oil-x',
      title: 'OIL-X ACS carvão ativado',
      description: 'Carvão ativado para tratamento complementar do vapor de óleo.',
      photo: { src: produto5, alt: 'Filtros de carvão ativado Parker OIL-X ACS' },
    },
    {
      id: 'cdv',
      group: 'hyperdrain',
      title: 'CDV dreno temporizado',
      description: 'Dreno compacto com filtro de aço inox e válvula manual de série.',
      photo: { src: produto6, alt: 'Dreno temporizado Parker CDV' },
    },
    {
      id: 'hde-x',
      group: 'hyperdrain',
      title: 'HDE-X dreno eletrônico',
      description: 'Perda zero de ar, sem programação nem calibração, com alarme.',
      photo: { src: produto7, alt: 'Drenos eletrônicos Parker HDE-X em quatro tamanhos' },
    },
    {
      id: 'hdf',
      group: 'hyperdrain',
      title: 'HDF dreno mecânico',
      description: 'Dreno de boia com perda zero de ar; dispensa energia elétrica.',
      photo: { src: produto8, alt: 'Dreno mecânico de boia Parker HDF' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  groups: readonly ShowcaseGroup[]
  items: readonly ShowcaseItem[]
}

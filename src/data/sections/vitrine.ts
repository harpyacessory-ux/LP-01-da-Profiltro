/**
 * Dados da seção "Vitrine de produtos" (biblioteca B2, fase: oferta).
 *
 * Fotos recortadas rente ao produto, com fundo transparente: o cartão ajusta cada uma pela base.
 * O primeiro grupo vira o cabeçalho da grade. Grupo com `photo` vira um cartão azul com a foto na base; sem
 * `photo`, só os produtos entram, e a âncora do grupo fica no primeiro deles.
 */
import type { ImageMetadata } from 'astro'
import type { Photo } from '@data/types'

import elementos from '@assets/vitrine/elementos.png'
import videoCapa from '@assets/vitrine/instalacao-oil-x.jpg'
import videoOilX from '@assets/vitrine/instalacao-oil-x.mp4'
import produto1 from '@assets/vitrine/produto-1.png'
import produto2 from '@assets/vitrine/produto-2.png'
import produto3 from '@assets/vitrine/produto-3.png'
import produto4 from '@assets/vitrine/produto-4.png'
import produto5 from '@assets/vitrine/produto-5.png'
import produto6 from '@assets/vitrine/produto-6.png'
import produto7 from '@assets/vitrine/produto-7.png'
import produto8 from '@assets/vitrine/produto-8.png'

/** Linha de produtos, que corresponde a um grupo de anúncio. */
export interface ShowcaseGroup {
  id: string
  label: string
  /** Frase curta sob o nome do grupo. */
  text: string
  /** Âncora do grupo, para sitelinks e URL final por grupo de anúncio. */
  anchor: string
  /** Foto larga na base do cartão azul. */
  photo?: Photo
  /** Vai para o campo "Interesse" do formulário. Vazio usa o nome do grupo. */
  interesse?: string
}

/** Vídeo ao lado do título: sem som, em repetição, com controles. */
export interface ShowcaseVideo {
  src: string
  poster: ImageMetadata
  /** Descrição para leitor de tela. */
  label: string
}

export interface ShowcaseItem {
  id: string
  /** id de um grupo de `groups`. */
  group: string
  /** Vai para o campo "Interesse" do formulário. */
  title: string
  /** O mesmo título, quebrado como aparece no cartão. */
  titleLines: readonly [string, string]
  /** 1 frase, 50–90 caracteres. */
  description: string
  photo: Photo
}

export const showcase = {
  eyebrow: 'Soluções Parker',
  title: 'Filtros e drenos Parker para ar comprimido',
  text: 'Separadores, filtros coalescentes, carvão ativado e drenos de condensado para tratar o ar da saída do compressor ao ponto de uso.',
  video: {
    src: videoOilX,
    poster: videoCapa,
    label: 'Animação da Parker: instalação do sistema OIL-X e troca do elemento filtrante',
  },
  groups: [
    {
      id: 'oil-x',
      label: 'Filtração OIL-X',
      text: 'Controle de óleo, água e partículas conforme a aplicação.',
      anchor: 'filtracao',
    },
    {
      id: 'elementos',
      label: 'Elementos Coalescentes',
      text: 'Para todos os modelos Parker domnick hunter.',
      anchor: 'elementos',
      photo: { src: elementos, alt: 'Fileira de elementos filtrantes de vários tamanhos e cores' },
      interesse: 'Elementos coalescentes',
    },
    {
      id: 'hyperdrain',
      label: 'Drenos Hyperdrain',
      text: 'Drenagem de condensado conforme a instalação.',
      anchor: 'drenos',
    },
  ],
  items: [
    {
      id: 'ws',
      group: 'oil-x',
      title: 'Separador de condensado WS',
      titleLines: ['Separador de', 'condensado WS'],
      description: 'Separa líquidos a granel e protege secadores e filtros seguintes.',
      photo: { src: produto1, alt: 'Separadores de condensado Parker WS em cinco tamanhos' },
    },
    {
      id: 'oil-x-pre',
      group: 'oil-x',
      title: 'OIL-X pré-filtros',
      titleLines: ['OIL-X', 'pré-filtros'],
      description: 'Coalescência AO/AA: reduz aerossóis de óleo, água e partículas.',
      photo: { src: produto2, alt: 'Filtros coalescentes Parker OIL-X em cinco tamanhos' },
    },
    {
      id: 'oil-x-pos',
      group: 'oil-x',
      title: 'OIL-X pós-filtros',
      titleLines: ['OIL-X', 'pós-filtros'],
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
      titleLines: ['OVR', 'carvão ativado'],
      description: 'Reduz vapores de óleo; exige pré-filtração antes do elemento.',
      photo: { src: produto4, alt: 'Filtro de carvão ativado Parker OVR em torre' },
    },
    {
      id: 'acs',
      group: 'oil-x',
      title: 'OIL-X ACS carvão ativado',
      titleLines: ['OIL-X ACS', 'carvão ativado'],
      description: 'Carvão ativado para tratamento complementar do vapor de óleo.',
      photo: { src: produto5, alt: 'Filtros de carvão ativado Parker OIL-X ACS' },
    },
    {
      id: 'cdv',
      group: 'hyperdrain',
      title: 'CDV dreno temporizado',
      titleLines: ['CDV', 'dreno temporizado'],
      description: 'Dreno compacto com filtro de aço inox e válvula manual de série.',
      photo: { src: produto6, alt: 'Dreno temporizado Parker CDV' },
    },
    {
      id: 'hde-x',
      group: 'hyperdrain',
      title: 'HDE-X dreno eletrônico',
      titleLines: ['HDE-X', 'dreno eletrônico'],
      description: 'Perda zero de ar, sem programação nem calibração, com alarme.',
      photo: { src: produto7, alt: 'Drenos eletrônicos Parker HDE-X em quatro tamanhos' },
    },
    {
      id: 'hdf',
      group: 'hyperdrain',
      title: 'HDF dreno mecânico',
      titleLines: ['HDF', 'dreno mecânico'],
      description: 'Dreno de boia com perda zero de ar; dispensa energia elétrica.',
      photo: { src: produto8, alt: 'Dreno mecânico de boia Parker HDF' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  video: ShowcaseVideo
  groups: readonly ShowcaseGroup[]
  items: readonly ShowcaseItem[]
}

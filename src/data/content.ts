/**
 * COPY DA ESTRUTURA FIXA.
 *
 * Só o que aparece em Header, Hero, Cotação e Footer — as quatro peças presentes
 * em toda LP do padrão. O copy das seções do meio vive em
 * `src/data/sections/<slug>.ts`, um arquivo por seção escolhida da biblioteca.
 *
 * Transcrito da ficha de execução (`docs/FICHA-LP.md`), campo `conteudo`. O conteúdo
 * que vem no template é o exemplo de referência, com imagens placeholder.
 */
import type { IconName } from './icons'
import type { Photo } from './types'

import heroBg from '@assets/heroBg.jpg'
import heroProdutos from '@assets/heroProdutos.png'

/* ------------------------------------------------------------------ tipos */

export interface HeroPoint {
  icon: IconName
  line1: string
  line2: string
}

export interface TrustItem {
  icon: IconName
  label: string
}

export interface Need {
  id: string
  icon: IconName
  line1: string
  line2: string
  /** Opção do campo "Interesse" do formulário. */
  interesse: string
}

/* ----------------------------------------------------------- vocabulário */

/** Vocabulário fixo de CTA (PROMPT-PADRAO-LP, item 8). Não variar. */
export const cta = {
  primary: 'Solicite sua cotação',
  primaryShort: 'Cotação',
  /** Texto pedido no briefing (hero, item 7), no lugar de "Identifique seu produto". */
  secondary: 'Enviar código do elemento',
} as const

/* ------------------------------------------------------------------ header */

export const header = {
  tagline: 'Filtração industrial',
} as const

/* -------------------------------------------------------------------- hero */

/** Quebras do H1 a partir de tablet; no celular o texto corre livre. */
const titleLines = ['Filtro de ar comprimido', 'e drenos para a', 'sua indústria'] as const

/** Topo da página conforme a imagem enviada em 22/12/2026 (docs/BRIEFING.md, "Topo da página"). */
export const hero = {
  eyebrow: 'Filtração industrial em Jundiaí, SP',
  title: titleLines.join(' '),
  titleLines,
  /** Trecho do H1 em azul. */
  titleHighlight: 'ar comprimido',
  text: 'Soluções Parker para filtração de ar comprimido, com seleção técnica para a sua aplicação.',
  audience: { icon: 'factory', label: 'Atendimento B2B para indústrias' },
  /** Selo sobre a foto: segunda parte em destaque. */
  tag: ['Soluções', 'Parker'],
  banner: { src: heroBg, alt: 'Tubulação de ar comprimido em ambiente industrial' },
  products: {
    src: heroProdutos,
    alt: 'Filtros Parker OIL-X, elementos coalescentes e drenos de condensado CDV e HDF',
  },
  points: [
    { icon: 'clock', line1: '41 anos de', line2: 'experiência acumulada' },
    { icon: 'layers', line1: 'Soluções Parker', line2: 'OIL-X e Hyperdrain' },
    { icon: 'pin', line1: 'Atendimento em', line2: 'todo o estado de SP' },
  ],
  /** Cada cartão leva à cotação com o campo "Interesse" já preenchido. */
  needs: {
    title: 'O que você precisa resolver?',
    items: [
      {
        id: 'condensado',
        icon: 'droplet',
        line1: 'Água condensada',
        line2: 'na linha',
        interesse: 'Separador de condensado WS',
      },
      {
        id: 'contaminantes',
        icon: 'droplet-dots',
        line1: 'Óleo, água e',
        line2: 'partículas',
        interesse: 'OIL-X pré-filtros',
      },
      {
        id: 'vapor',
        icon: 'vapor',
        line1: 'Vapor de óleo',
        line2: '',
        interesse: 'OVR carvão ativado',
      },
      {
        id: 'drenagem',
        icon: 'drain',
        line1: 'Drenar o',
        line2: 'condensado',
        interesse: 'Drenos Hyperdrain',
      },
      {
        id: 'reposicao',
        icon: 'element',
        line1: 'Repor elemento',
        line2: 'filtrante',
        interesse: 'Reposição de elemento filtrante',
      },
    ],
  },
} as const satisfies {
  eyebrow: string
  title: string
  titleLines: readonly string[]
  titleHighlight: string
  text: string
  audience: TrustItem
  tag: readonly [string, string]
  banner: Photo
  products: Photo
  points: readonly [HeroPoint, HeroPoint, HeroPoint]
  needs: { title: string; items: readonly [Need, Need, Need, Need, Need] }
}

/* ----------------------------------------------------------------- cotação */

export const quote = {
  eyebrow: 'Solicite sua cotação',
  title: 'Informe os dados da aplicação e solicite uma cotação técnica.',
  text: 'Atendimento B2B para especificação e reposição conforme a necessidade, em todo o estado de São Paulo.',
  trust: [
    { icon: 'sliders-wide', label: 'Seleção técnica' },
    { icon: 'factory-chimney', label: 'Atendimento B2B' },
    { icon: 'pin', label: 'Atendimento em todo o estado de SP' },
  ],
  /** Nota de LGPD exibida abaixo do formulário. */
  lgpd: `Seus dados são usados apenas para responder à sua solicitação de cotação, conforme a LGPD.`,
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  trust: readonly [TrustItem, TrustItem, TrustItem]
  lgpd: string
}

/* ------------------------------------------------------------------ footer */

export const footer = {
  credit: { label: 'B2 Marketing Industrial', url: 'https://b2marketingindustrial.com.br' },
} as const

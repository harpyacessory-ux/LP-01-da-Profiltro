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
import { site } from './site'

import heroBg from '@assets/heroBg.png'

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
  tagline: site.product,
} as const

/* -------------------------------------------------------------------- hero */

export const hero = {
  eyebrow: 'Filtração industrial em Jundiaí, SP',
  title: 'Filtro de ar comprimido e drenos Parker para a sua indústria',
  text: 'Separadores WS, filtros OIL-X pré e pós, carvão ativado e drenos Hyperdrain, com seleção técnica para a sua aplicação.',
  /** Etiqueta com ícone, entre o subtítulo e as três provas. */
  pill: { icon: 'factory', label: 'Atendimento B2B' },
  banner: {
    src: heroBg,
    alt: 'Filtros Parker OIL-X e drenos de condensado Hyperdrain em ambiente industrial',
  },
  points: [
    { icon: 'layers', line1: 'Soluções Parker', line2: 'OIL-X e Hyperdrain' },
    { icon: 'clock', line1: '41 anos de', line2: 'experiência acumulada' },
    { icon: 'pin', line1: 'Atendimento em', line2: 'todo o estado de SP' },
  ],
  /** Aviso de público, abaixo dos botões. */
  notice: 'Atendimento somente para indústrias. Não atendemos uso residencial nem automotivo.',
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  pill: TrustItem
  notice: string
  banner: Photo
  points: readonly [HeroPoint, HeroPoint, HeroPoint]
}

/* ----------------------------------------------------------------- cotação */

export const quote = {
  eyebrow: 'Solicite sua cotação',
  title: 'Informe os dados da aplicação e solicite uma cotação técnica.',
  text: 'Atendimento B2B para especificação e reposição conforme a necessidade, em todo o estado de São Paulo.',
  trust: [
    { icon: 'sliders', label: 'Seleção técnica' },
    { icon: 'factory', label: 'Atendimento B2B' },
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

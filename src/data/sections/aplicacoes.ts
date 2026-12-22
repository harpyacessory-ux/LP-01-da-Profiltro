/**
 * Dados da seção "Aplicações" (biblioteca B2, fase: prova).
 *
 * 4 cards com foto larga (20:11) e cabeçalho centrado. O card inteiro é o CTA.
 */
import type { Photo } from '@data/types'

import app1 from '@assets/aplicacoes/aplicacao-1.png'
import app2 from '@assets/aplicacoes/aplicacao-2.png'
import app3 from '@assets/aplicacoes/aplicacao-3.png'
import app4 from '@assets/aplicacoes/aplicacao-4.png'

export interface Application {
  id: string
  label: string
  description: string
  photo: Photo
}

export const applications = {
  eyebrow: 'Seleção para seu processo',
  title: 'Onde tratar o ar comprimido',
  /** Trecho do título em azul. */
  titleHighlight: 'ar comprimido',
  text: 'Cada ponto da rede pede um tratamento, da saída do compressor até onde o ar chega ao processo.',
  items: [
    {
      id: 'saida-compressor',
      label: 'Saída do compressor',
      description: 'Separação do condensado após o pós-resfriador, antes da rede.',
      photo: { src: app1, alt: 'Separadores de condensado Parker WS, roscados e flangeado' },
    },
    {
      id: 'protecao-secadores',
      label: 'Proteção de secadores',
      description: 'Pré-filtração que protege secadores de óleo e partículas.',
      photo: { src: app2, alt: 'Filtros Parker OIL-X ao lado de um secador de ar comprimido' },
    },
    {
      id: 'pontos-de-uso',
      label: 'Ar em pontos de uso',
      description: 'Pós-filtração e carvão ativado onde o ar chega ao processo.',
      photo: { src: app3, alt: 'Linha de envase com garrafas presas por garras' },
    },
    {
      id: 'drenagem',
      label: 'Drenagem de filtros e secadores',
      description: 'Remoção do condensado em filtros, secadores e reservatórios.',
      photo: { src: app4, alt: 'Drenos de condensado Parker HDE-X e HDF' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly [Application, Application, Application, Application]
}

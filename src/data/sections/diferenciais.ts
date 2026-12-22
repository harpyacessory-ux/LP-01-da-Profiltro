/**
 * Dados da seção "Diferenciais" (biblioteca B2, fase: autoridade).
 *
 * Texto e foto em curva, com os 5 diferenciais em uma faixa abaixo. São 5 exatos: a faixa tem 5 colunas.
 */
import type { IconName } from '@data/icons'
import type { Photo } from '@data/types'

import cenario from '@assets/diferenciais/cenario.jpg'
import pessoa from '@assets/diferenciais/pessoa.png'

export interface Reason {
  icon: IconName
  title: string
  description: string
}

export const why = {
  eyebrow: 'Por que a PROFILTRO',
  titleLines: ['Condensado não pode', 'chegar ao processo.'],
  text: 'A água condensada causa corrosão da tubulação e danos a válvulas, cilindros e ferramentas pneumáticas. Óleo, água e partículas podem afetar equipamentos e processos.',
  scene: { src: cenario, alt: 'Bancada de aço em área industrial com tubulação' },
  /** No lugar da pessoa recortada (sem foto de equipe no material): produtos, com sombra e reflexo próprios. */
  person: { src: pessoa, alt: 'Filtro Parker OIL-X em corte e elementos filtrantes' },
  reasons: [
    {
      icon: 'clock',
      title: 'Experiência acumulada',
      description: '41 anos de experiência na seleção de soluções.',
    },
    {
      icon: 'sliders',
      title: 'Seleção técnica',
      description: 'Dimensionamento pela vazão e pela pressão de operação.',
    },
    {
      icon: 'bolt',
      title: 'Menor perda de carga',
      description: 'Pressão diferencial baixa reduz o consumo de energia.',
    },
    {
      icon: 'check',
      title: 'Desempenho ensaiado',
      description: 'Coalescência testada pela ISO\u00a012500-1 e ISO\u00a08573.',
    },
    {
      icon: 'droplet',
      title: 'Drenagem sem perda',
      description: 'Drenos HDE-X e HDF com perda zero de ar.',
    },
  ],
} as const satisfies {
  eyebrow: string
  titleLines: readonly string[]
  text: string
  scene: Photo
  person: Photo
  reasons: readonly [Reason, Reason, Reason, Reason, Reason]
}

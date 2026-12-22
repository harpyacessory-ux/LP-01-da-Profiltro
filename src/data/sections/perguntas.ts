/**
 * Dados da seção "Perguntas frequentes" (biblioteca B2, fase: autoridade).
 *
 * 4 a 8 perguntas. Servem para derrubar a última objeção antes do formulário, não
 * para explicar o produto — isso é trabalho das seções de oferta. Se a resposta
 * passar de 3 linhas, a objeção é grande demais para um acordeão e merece seção.
 *
 * As perguntas são as que o comercial realmente ouve, na palavra do cliente.
 */
export interface Question {
  id: string
  question: string
  answer: string
}

export const faq = {
  eyebrow: 'Perguntas frequentes',
  title: 'Dúvidas antes de pedir a cotação',
  /** Trecho do título em azul. */
  titleHighlight: 'pedir a cotação',
  text: 'O que considerar para especificar, comprar e acompanhar um filtro de ar comprimido.',
  items: [
    {
      id: 'qual-filtro',
      question: 'Qual filtro eu preciso?',
      answer:
        'Depende da qualidade de ar requerida e das condições de entrada. Envie vazão, pressão e contaminantes para a avaliação técnica.',
    },
    {
      id: 'prazo',
      question: 'Qual o prazo de entrega?',
      answer: 'Consulte disponibilidade e configuração com a equipe.',
    },
    {
      id: 'contaminantes',
      question: 'Quais contaminantes devo considerar?',
      answer:
        'Partículas, água e óleo, conforme as condições do sistema. A ISO\u00a08573-1 classifica a pureza, e a classe sai da análise de risco de cada ponto de uso.',
    },
    {
      id: 'desempenho',
      question: 'Como acompanhar o desempenho do filtro?',
      answer:
        'Registre o diferencial de pressão, o ponto de orvalho e a manutenção, e revise a especificação quando o processo mudar.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly Question[]
}

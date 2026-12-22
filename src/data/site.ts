/**
 * Dados globais da LP. Tudo que aparece em mais de um lugar (head, header, footer,
 * JSON-LD) vem daqui. Transcrito da ficha de execução (`docs/FICHA-LP.md`): campos `site` e `campanha`.
 */
export const site = {
  /** Nome completo da empresa (entrada 1). */
  brand: 'Profiltro Microfiltração de Gases e Líquidos',
  /** Nome curto usado em frases como "Por que a …" (entrada 2). */
  brandShort: 'PROFILTRO',
  /** Produto principal, no plural (entrada 3). Vai na tagline do header e no H1. */
  product: 'Filtros e drenos para ar comprimido',
  /** Contexto de uso (entrada 4). Completa o H1 e o title. */
  context: 'especificação, compra e reposição',
  /** URL absoluta da página no ar (entrada 10). Usada em canonical e og:url. */
  url: 'https://lp-01-profiltro.vercel.app/',
  /** Endereço completo com CEP (entrada 9). Footer e JSON-LD. */
  address: 'Av. Dr. Paulo Moutram, 333 - Jardim Paulista I, Jundiaí - SP',
  /** Link da política de privacidade do cliente (entrada 10). Vazio esconde o link, mas a nota de LGPD continua. */
  privacyUrl: 'https://www.profiltro.com.br/politica-privacidade-br',
  /** Versão do padrão B2 que esta LP segue. Não editar manualmente; vem do template. */
  standardVersion: '2.8.0',
} as const

/**
 * Shortcodes do plugin de atendimento do WordPress (entrada 11 da entrevista).
 *
 * Ficam aqui, e não na página, porque `src/pages/index.astro` é gerado por
 * `npm run compose` e seria sobrescrito a cada recomposição.
 */
export const shortcodes = {
  /** Chat na coluna de 300px do hero. */
  chat: '[atendimento_chat id="default"]',
  /** Formulário da seção de cotação. */
  form: '[atendimento_form id="default-form"]',
} as const

/** Título da aba. Fora da fórmula do padrão: "produto para contexto" não traria a palavra-chave na forma natural. */
export const title = 'Filtro de ar comprimido e drenos Parker | PROFILTRO'

/** Meta description (≤ 160 caracteres). Ajuste o texto, mantendo marcas e o apoio técnico. */
export const description =
  'Filtro de ar comprimido Parker OIL-X, separador WS, carvão ativado e drenos Hyperdrain. Seleção técnica e cotação para indústrias de todo o estado de SP.'

/**
 * Campanha que leva tráfego para esta LP (entrada 15). Quem clica digitou a
 * palavra-chave antes: se o H1 não a repete, a pessoa volta para o Google.
 */
export const campaign = {
  /**
   * Palavra-chave principal, como está na campanha. O `check:lp` falha se ela não
   * estiver no H1 e no title — aceita maiúscula, acento, plural e outra ordem.
   * `null` quando a LP não tem campanha definida; vazio é entrada não preenchida.
   */
  mainKeyword: 'filtro ar comprimido',
  /**
   * Negativas **de oferta** da campanha — o que a empresa não vende. O `check:lp`
   * avisa quando o texto da página usa uma delas. As de intenção (emprego, curso)
   * ficam só no BRIEFING.md.
   */
  negatives: [
    'purificador doméstico',
    'filtro torneira',
    'ar condicionado residencial',
    'filtro cabine carro',
    'filtro óleo motor',
    'compressor portátil',
    'compressor odontológico',
    'filtro piscina',
  ],
  /**
   * Claims que o briefing proíbe ("autorizado", "distribuidor", "até 42%"), em todas
   * as formas em que podem aparecer. O `check:lp` falha se a página usar qualquer um.
   */
  forbidden: [
    'exclusivo',
    'exclusiva',
    'distribuidor autorizado',
    'distribuidora autorizada',
    'representante oficial',
    'garantia de 10 anos',
    'vida útil de 12 meses',
    'garantia de vida útil',
    'mais de 99% da água condensada',
    '35 anos',
    'atendem a todos os requisitos das normas internacionais',
  ],
} as const satisfies {
  mainKeyword: string | null
  negatives: readonly string[]
  forbidden: readonly string[]
}

/** WhatsApp comercial (entrada 12). Número no formato internacional, só dígitos (ex.: 5511999999999). Vazio desativa o botão flutuante. */
export const whatsapp = ''

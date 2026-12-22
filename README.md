# LP 01 PROFILTRO: Filtração e drenos

Landing page estática (`public/`) com uma função Vercel (`api/lead.js`). Sem build.

- **Formulário:** defina `LEAD_WEBHOOK_URL` nas variáveis de ambiente do projeto na Vercel e publique de novo. Sem ela, o envio falha e a página avisa o visitante.
- **Chat, formulário externo e GTM:** cole os códigos em `public/config.js`.
- **Conversão:** o envio confirmado dispara `lead_enviado` no `dataLayer`. UTMs, `gclid`, `gbraid` e `wbraid` seguem com o lead.
- **Âncoras para sitelinks:** `#solucoes`, `#filtracao`, `#drenos`, `#modelos`, `#cotacao`.
- **Endereços:** `/` e `/filtracao-drenos` servem a mesma página.

# RAVIK TRADE

Copie [.env.example](.env.example) para `.env.local` e defina somente identificadores públicos. Confirme o e-mail de atendimento antes de preencher `NEXT_PUBLIC_SUPPORT_EMAIL`. Revise os dados da empresa, jurisdições, condições comerciais, política de retenção e documentos legais antes de publicar.

## Medição

Escolha GA4 direto ou GTM. Se ambos os IDs estiverem presentes, o GTM tem prioridade. Configure o contêiner com uma tag Google vinculada à propriedade GA4 e `send_page_view=false`. Desative a medição otimizada automática de formulários, navegação e cliques externos. Exija consentimento para analytics em todas as tags. Mantenha publicidade desativada. Use os parâmetros filtrados de evento, evite variáveis de URL bruta, referenciador, texto livre ou campos do DOM.

Em `NEXT_PUBLIC_UTM_ALLOWLIST`, separe os códigos públicos de campanha por vírgula. Exclua identificadores de pessoas ou transações. No modo de depuração, confira a ausência de tags antes da escolha e após recusa. Após aceite, confira um `page_view` por página, `select_content` para login, registro e riscos e a retirada do consentimento pelo rodapé. O clique em registro mede intenção. Para confirmar o cadastro, a aplicação de destino precisa enviar `sign_up` após o sucesso, com consentimento próprio.

## Publicação

Execute `npm ci` e `npm run build` após alterar as variáveis. A exportação está em `out/`. Cada nova rota indexável deve integrar `publicRoutes` em `lib/site.ts`. Confira o sitemap regenerado e o canonical da página.

Em hospedagem estática com CDN, configure resolução de URLs sem extensão para arquivos HTML, HTTPS, compressão Brotli ou Gzip e as regras de cache de `public/_headers`. Em servidor próprio com Caddy, execute `caddy run --config Caddyfile` na raiz do projeto após apontar o DNS e liberar as portas 80 e 443. O certificado depende da validação do domínio.

Após publicação, verifique a propriedade de prefixo de URL com o token de meta tag ou a propriedade de domínio via DNS. Envie [sitemap.xml](https://raviktrade.com/sitemap.xml) e confira [robots.txt](https://raviktrade.com/robots.txt).

[Search Console](https://search.google.com/search-console/) · [Google Analytics](https://analytics.google.com/) · [Tag Manager](https://tagmanager.google.com/) · [PageSpeed Insights](https://pagespeed.web.dev/) · [Schema Validator](https://validator.schema.org/) · [Google Trends](https://trends.google.com/)

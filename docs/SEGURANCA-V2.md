# Revisão de segurança — v2.0

## Escopo
Revisão estática do cliente web/PWA, com foco em importação JSON, sinks DOM, CSP e limites do GitHub Pages. Não é pentest externo nem garantia de ausência de vulnerabilidades.

## Correções
- Importação limitada a 1 MiB no cliente.
- Arquivo deve ter extensão .json ou MIME application/json.
- JSON importado passa por validação de tipo, profundidade (32), quantidade de nós (20.000), tamanho de strings (10.000) e bloqueio de chaves perigosas: __proto__, prototype e constructor.
- Strings com marcação HTML, javascript:, data:text/html e atributos on* são recusadas antes da normalização.
- O estado só é substituído depois de parse + validação concluídos; falha mantém o estado atual.
- CSP por meta: default-src/script-src 'self', script-src-attr 'none', object-src 'none', base-uri/form-action 'self', connect-src/worker-src/manifest-src 'self'; imagens locais/data/blob; estilos locais + inline necessários à UI existente.
- Referrer-Policy via meta strict-origin-when-cross-origin.
- Cache PWA renomeado para v2.0.0-rc.1 e inclui a página de novidades.

## Análise de XSS e sinks
O importador não injeta diretamente o JSON no DOM. O risco indireto estava no uso de Object.assign durante normalização, que preserva propriedades arbitrárias; agora o validador percorre o payload e rejeita chaves de protótipo e padrões de conteúdo executável/HTML. Os campos numéricos, IDs de lições, recompensas e filas continuam sujeitos às validações específicas existentes.

O app ainda possui usos de innerHTML para construir interface a partir de conteúdo estático do próprio repositório (currículo, textos e dados internos). A defesa recomendada é migrar progressivamente esses pontos para createElement/textContent e templates estáticos. A CSP bloqueia scripts inline e atributos de evento, reduzindo o impacto de uma injeção, mas não substitui essa migração. Auditoria manual de todos os sinks e revisão externa continuam recomendadas.

## GitHub Pages: limites de headers
GitHub Pages é hospedagem estática. O repositório não consegue definir livremente cabeçalhos HTTP de resposta por configuração local do servidor. A CSP meta é aplicada a parte das diretivas, mas não oferece todas as funções de uma CSP enviada como header. Em particular, frame-ancestors não funciona em meta. HSTS, X-Content-Type-Options, Permissions-Policy, X-Frame-Options e CSP completa dependem de suporte de servidor/CDN; não declarar que estão configurados no Pages.

Se esses headers forem requisito de lançamento, usar um host/CDN com configuração explícita e validar a resposta HTTP real antes da publicação.

## Riscos e pendências
- A validação reduz a superfície, mas não autentica backups; importe arquivos apenas de fonte conhecida.
- Limites de tamanho e estrutura não substituem revisão semântica nem assinatura/autenticidade.
- Testes automatizados são estáticos/unitários; não substituem DAST, teste manual, navegador real ou pentest.
- Revisar continuamente conteúdo do currículo e sinks innerHTML antes de aceitar conteúdo editorial dinâmico.
- Não há autenticação, servidor de dados ou API própria nesta versão.

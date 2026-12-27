# Desempenho — v1.8 beta

- Scripts clássicos com `defer` preservam ordem de execução e evitam bloquear a análise inicial do HTML.
- Cache PWA recebe identificador versionado v1.8.0 e inclui o módulo novo.
- Nenhuma dependência externa, fonte remota, telemetria ou mídia nova foi adicionada.
- Sons usam Web Audio nativo apenas após interação, com contexto de curta duração.

Não há medição Lighthouse/Core Web Vitals neste ambiente. Não declarar ganhos numéricos sem medição em aparelhos reais. Minificação e divisão adicional de bundles dependem de pipeline e métricas reproduzíveis.

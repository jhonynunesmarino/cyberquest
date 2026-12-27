# Desempenho e PWA — CyberQuest v1.7.0

## Cache e carregamento
- O service worker utiliza o cache nomeado `cyberquest-shell-v1.7.0`; a ativação remove caches antigos e assume controle das páginas abertas.
- O shell inclui HTML, CSS, scripts do currículo/progresso/laboratórios e módulos versionados, além dos ícones e manifesto.
- Os caminhos são relativos à raiz implantada, preservando compatibilidade com GitHub Pages em subcaminho.
- O cache inicial usa `addAll`: se algum recurso listado falhar, a instalação pode falhar integralmente. Ao adicionar/remover assets, atualizar a lista e testar instalação/atualização offline.

## Medições disponíveis nesta entrega
A árvore Git registra tamanhos de arquivos-fonte em bytes, não transferência comprimida nem tempo de execução. A suíte automatizada é executada por Node.js via `npm test` no workflow do GitHub Actions. Esses números não equivalem a LCP, INP, CLS, FPS, memória ou tempo até interação.

Não foi executado Lighthouse nem teste de rede/dispositivo nesta revisão. Portanto, não declaramos pontuação, ganho percentual, Core Web Vitals ou tempo de carregamento. Medições reais pendentes: Lighthouse em desktop e Android, DevTools Network com cache frio/quente, Performance panel e teste offline após atualização do service worker.

## Otimizações preservadas
- Respostas atualizam indicadores sem reconstruir toda a trilha.
- Laboratórios e módulos avançados são inicializados sob demanda.
- Respeito à preferência de movimento reduzido no CSS.

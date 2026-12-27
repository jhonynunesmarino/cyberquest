# Desempenho — v1.4.0

## Mudanças implementadas
- `sync(renderTrack=true)` permite atualizar os indicadores globais sem reconstruir a árvore de unidades. O fluxo de resposta chama `sync(false)`; a lista só é refeita quando a trilha realmente muda.
- `initLabs()` mantém o guard `labsInitialized` e só monta o DOM dos laboratórios na primeira abertura da aba.
- A interface usa renderização por seção: revisão, estatísticas e conquistas são atualizadas quando a respectiva tela é aberta.

## Como a medição é feita
O pipeline CI executa `npm test` em Node.js 20. Os testes de regressão verificam que o fluxo de resposta não chama a renderização da trilha e que a inicialização dos laboratórios permanece protegida pelo guard. Isso é uma medição estrutural automatizada, não um benchmark de tempo de pintura/layout do navegador.

Não há nesta versão dados de FPS, Core Web Vitals, consumo de memória ou tempo real de renderização em Android. Esses números exigem navegador/dispositivo e devem ser medidos no próximo ciclo com Lighthouse/Performance panel, em desktop e Android de entrada. Não alegamos otimização de tempo de execução sem essa coleta.

# Desempenho e PWA — CyberQuest v1.7.0

## Cache e carregamento
- Cache do shell versionado como `cyberquest-shell-v1.7.0`; a ativação remove o cache anterior e assume controle das páginas abertas.
- O novo módulo `v17.js` foi incluído explicitamente no precache. Todos os caminhos permanecem relativos para funcionar na raiz e em subpastas como GitHub Pages.
- A revisão inteligente é carregada como um módulo local leve e só monta seus controles na tela de revisão; não adiciona dependências externas nem chamadas de rede.

## Medições verificáveis
A suíte mede bytes dos arquivos estáticos e aplica orçamento ao conjunto crítico. O valor exato por arquivo e o tempo da suíte devem ser obtidos pelo runner CI no commit desta versão; não há medição de Lighthouse, Core Web Vitals, memória, FPS ou latência de interação em navegador nesta entrega. Não declaramos ganhos percentuais nem tempos de carregamento sem coleta real.

## Validação manual pendente
Executar Lighthouse em desktop e Android de entrada, conferir cache frio/quente e atualização após instalação, testar modo offline e confirmar que a versão antiga do service worker é removida. Testes com throttling e dispositivo físico ainda são necessários.

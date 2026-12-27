# Desempenho — CyberQuest v1.4.0

## Otimizações
- O fluxo de resposta atualiza XP, vidas e indicadores por `sync(false)`, sem reconstruir a lista inteira de unidades/questões. A lista é atualizada quando a trilha muda após conclusão ou importação.
- `initLabs()` continua protegido por `labsInitialized`: o DOM dos laboratórios é montado somente na primeira abertura.
- Os módulos da academia v1.4 também são inicializados sob demanda pela navegação.

## Medição e limites
O CI executa testes estruturais em Node.js 20 para verificar que o caminho de resposta não chama `renderUnits()` e que a inicialização lazy dos laboratórios continua protegida. A suíte de validação do candidato passou em 36 testes em 100,4 ms; a execução automática após a integração em `main` também passou em 36 testes em 134,9 ms no runner GitHub Actions. Esse número mede a suíte Node, não o tempo de pintura/layout do navegador.

Não foram coletados FPS, Core Web Vitals, memória ou tempos de interação em dispositivos reais nesta entrega. Para números reais, o próximo ciclo deve medir Lighthouse e Performance panel em desktop e Android de entrada. Não atribuímos um ganho percentual sem essa medição.

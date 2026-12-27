# CyberQuest

## v2.2.0-beta — candidato
- Kit beta com roteiros Android/iOS, relato local, status e checklist.
- Unidades mobile e privacidade avançada; prova iniciante cronometrada por área.
- Meta semanal e lembrete local enquanto o app estiver aberto.

## v2.1.0 — candidato
- Duas unidades avançadas novas: Segurança em APIs e Forense Digital Básica Simulada.
- Desafio semanal temático com calendário local e recompensa única por semana.
- Relatório PDF gerado no próprio navegador, sem upload.
- Renderização de dados dinâmicos migrada para createElement/textContent e carregamento sob demanda dos módulos avançados.
- Consulte `docs/V2.1-IMPLEMENTACAO.md` para limites, compatibilidade e orçamentos de desempenho.


## v1.7.0 — concluída e validada
- Revisão inteligente funcional: fila combina revisões vencidas e exercícios de lições com erros recentes, sem duplicatas; meta 5/10/20 salva localmente e validada no backup.
- Sessão apresenta acertos e total revisado; concede no máximo 5 XP uma vez por dia.
- Gerador pedagógico ajustado em 2 modelos: completar agora exige a resposta completa (ou a primeira etapa explicitamente indicada); ordenar distingue fluxos específicos e fluxo defensivo geral. A mudança afeta 100 exercícios gerados (50 lições × 2 formatos).
- Testes cobrem fila, deduplicação, meta/importação, anti-farm, clareza dos formatos e sintaxe de todos os módulos JavaScript. GitHub Actions executou `npm test` com sucesso (85 testes declarados).
- Unidade de nuvem/identidade, revisão inteligente e correções editoriais entregues; a validação automatizada está verde.

## v1.7.0 — profundidade e retenção
- Cinco lições práticas: redes sociais, golpes PIX/bancários, trabalho remoto, backup/recuperação e IA/deepfakes.
- Missões diárias/semanais anti-farm, desafio opcional de 60 segundos e mascote CyberSentinela.
- Guia TWA: `docs/TWA-ANDROID.md`.

# CyberQuest — Academia Digital

PWA educativa em português para aprender cibersegurança por missões curtas, com conteúdo defensivo e simulações locais.

## Executar localmente
Sirva a raiz por HTTP (service workers não funcionam via `file://`):
```bash
python -m http.server 8080
```
Acesse http://localhost:8080. Para instalação PWA, use HTTPS ou localhost.

## Recursos
- PWA responsiva com manifest, service worker e cache offline versionado.
- 17 unidades / 56 lições sobre fundamentos CIA, senhas/MFA, phishing, redes, Linux, criptografia, OWASP, malware, logs/SIEM, incidentes, nuvem, LGPD e carreira.
- Exercícios com feedback explicativo, XP, níveis, sequência diária, vidas, gemas, revisão espaçada, estatísticas e conquistas.
- Exportação/importação de progresso JSON com validação e compatibilidade com progresso anterior.
- Laboratórios offline com terminal Linux fictício, investigações com timeline e desafios OWASP defensivos.
- Academia v1.4: simulador DNS/TCP/TLS/HTTP, SIEM fictício, desafios OWASP, temporadas e certificado interno sem validade oficial.
- Academia v1.5: trilhas avançadas de SOC, web, redes e Linux; avaliação por competência e relatório local exportável.
- Oito cenários de resposta a incidentes, incluindo phishing, autenticação suspeita, transferência atípica, ransomware simulado, configuração cloud, integridade de backup, privilégio e token de fornecedor.
- Recompensas de laboratório únicas por desafio; repetir uma resposta ou concluir novamente não gera XP adicional.
- Foco visível, navegação por teclado, estados ARIA, movimento reduzido e alvos interativos com altura mínima de 44 px.
- Progresso salvo localmente; sem conta, backend, sincronização, analytics, anúncios ativos ou pagamentos nesta versão.

## GitHub Pages
Os caminhos do HTML, manifest e service worker são relativos à pasta do app, para suportar hospedagem na raiz e em subpasta. Para ativar manualmente, abra **Settings → Pages**, escolha **Deploy from a branch**, selecione `main` e `/(root)`, e salve. O GitHub mostrará o status e o endereço publicado.

URL esperada para este repositório, **somente depois de ativar Pages**:
`https://jhonynunesmarino.github.io/cyberquest/`

A configuração não foi ativada por esta entrega; confirme o status em Settings → Pages antes de divulgar o link. O cache e o registro do service worker usam a base relativa do app, inclusive quando o repositório é servido em `/cyberquest/`.

## Testes automatizados
Execute `npm test` com Node.js 20 ou compatível, sem dependências externas. A suíte cobre currículo, progressão, laboratórios, cenários v1.6, anti-farm, temporadas em fusos distintos, manifest, caminhos relativos, cache PWA, acessibilidade estática e orçamento de tamanho dos arquivos. Testes estáticos não substituem teste manual em navegadores, Android ou leitores de tela reais.

## Segurança, privacidade e limitações
Todos os cenários são fictícios e defensivos. Nenhum comando ou caso acessa sistemas reais. O progresso fica em `localStorage`; limpar os dados do navegador pode apagá-lo. O service worker armazena arquivos do app para uso offline. O app não envia progresso para servidores nem implementa analytics, SDK de anúncios, compras ou contas. A hospedagem pode manter logs técnicos de acesso conforme as práticas do provedor.

O espaço de anúncio é apenas placeholder visual: nenhum anúncio é carregado. Premium é demonstração local, sem assinatura ou cobrança. Consulte [docs/PRIVACIDADE.md](docs/PRIVACIDADE.md), [docs/ADMOB.md](docs/ADMOB.md) e [docs/PLAY-STORE.md](docs/PLAY-STORE.md) antes de qualquer publicação ou integração.

A revisão de acessibilidade e desempenho desta versão é estática e automatizada; não equivale a auditoria WCAG completa, Lighthouse/Core Web Vitals ou testes com tecnologias assistivas e dispositivos físicos. Aprovação de loja, compatibilidade universal e receita não são garantidas.

## Estrutura
`index.html`, `styles.css`, `app.js`, `curriculum.js`, `progress.js`, `labs.js`, `v14.js`, `v15.js`, `manifest.webmanifest`, `service-worker.js`, `assets/`, `docs/`, `tests/`.

Licença: ainda não definida. Defina uma licença antes de aceitar contribuições externas.

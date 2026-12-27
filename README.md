# CyberQuest — Academia Digital

PWA educativa em português para aprender cibersegurança por missões curtas, com identidade visual cyber original.

## Executar localmente
Sirva a raiz por HTTP (service workers não funcionam via `file://`):
```bash
python -m http.server 8080
```
Acesse http://localhost:8080. Para instalação PWA, use HTTPS ou localhost.

## Recursos
- PWA responsiva com manifest, service worker e cache offline básico.
- 13 unidades / 42 lições sobre fundamentos CIA, senhas/MFA, phishing, redes, Linux, criptografia, OWASP, malware, logs/SIEM, incidentes, nuvem, LGPD e carreira.
- Exercícios de múltipla escolha, verdadeiro/falso, ordenar etapas e completar conceito; cenários simulados de phishing, logs e resposta a incidentes.
- Feedback explicativo, XP, nível, sequência diária, vidas, gemas, meta diária, revisão espaçada adaptativa, estatísticas e conquistas.
- Fila por exercício com intervalos de 1, 3, 7, 14, 30 e 60 dias; erros antecipam a revisão para 10 minutos.
- Exportação/importação de progresso JSON com validação e compatibilidade com dados da v1.1.
- Cenários fictícios adicionais de QR phishing, correlação de logs e resposta a suspeita de exfiltração.
- Foco visível, navegação por teclado, diálogo com gestão de foco, mensagens aria-live e respeito à preferência por movimento reduzido.
- Conquistas com descrições e progresso visual/numérico; importação valida tipos, limites e IDs conhecidos dos laboratórios.
- Progresso salvo localmente via localStorage.
- Tela Grátis/Premium com placeholders de anúncio e demonstração Premium sem cobrança.

- Laboratórios offline: seis missões de terminal Linux com sistema de arquivos fictício, investigações com timeline e cinco desafios OWASP defensivos (SQLi, XSS, controle de acesso, CSRF e configuração insegura).
- Missões verificáveis, XP de laboratório e conquistas próprias, com recompensa única para evitar farm.

- Academia v1.4: simulador visual DNS/TCP/TLS/HTTP, SIEM offline com correlação e triagem, desafios OWASP em três etapas, temporadas e placar pessoal local.
- Certificado interno com código verificável apenas no perfil local; não possui validade oficial nem assinatura digital.

- Temporadas v1.4 preservam a pontuação registrada ao consultar o placar, inclusive em datas de teste controladas; a pontuação não pode ser repetida na mesma temporada.

- Academia v1.5: trilhas práticas avançadas de SOC, web, redes e Linux; avaliação de competência por área e relatório de evolução exportável em JSON.
- Avaliações e relatórios são locais, sem backend, sincronização ou ranking externo.

## v1.5 — trilhas avançadas e evolução
- Quatro trilhas práticas fictícias e defensivas: SOC, segurança web, redes e hardening Linux, com três etapas ordenadas cada.
- Avaliação de competências por área em quatro domínios; a última resposta de cada questão define a pontuação, evitando farm por repetição.
- Relatório individual com XP, lições, laboratórios, progresso por trilha, níveis de competência e recomendações; prévia e exportação JSON local.
- Progresso avançado validado contra IDs e etapas conhecidas. Os dados permanecem no navegador e são compatíveis com o progresso anterior.
- Temporadas trimestrais usam calendário UTC para manter o resultado igual em fusos diferentes; a pontuação continua local e não pode ser repetida na mesma temporada.

## Testes automatizados
Execute `npm test` com Node.js (sem dependências externas). A suíte cobre trilha, laboratórios v1.3, academia v1.4, fronteiras trimestrais em fusos diferentes e módulos v1.5.

## Segurança e limitações
Todos os cenários são fictícios e defensivos. Não há exploração ou acesso a sistemas reais, backend, contas, sincronização, analytics, publicidade ativa, compras ou certificação. O progresso fica no dispositivo/navegador. A repetição espaçada é local e baseada em acertos/erros por exercício; não sincroniza entre dispositivos. A recuperação de vidas ocorre ao virar o dia local. O suporte PWA varia entre plataformas e versões. A revisão de acessibilidade/desempenho da v1.4 foi estática e cobriu foco visível, skip link, estados anunciados, movimento reduzido e breakpoints mobile; não substitui auditoria WCAG, axe/Lighthouse nem testes físicos em toda a frota Android. O placar é individual/local, não uma classificação entre jogadores. O código de certificado usa verificação local simples, não assinatura criptográfica, e não tem validade oficial.

## Publicação
Consulte [docs/PLAY-STORE.md](docs/PLAY-STORE.md) para hospedagem HTTPS, TWA/Capacitor, AAB, privacidade, ficha da loja, classificação, AdMob e Billing. A aprovação depende de testes e políticas externas e não é garantida.

## Estrutura
`index.html`, `styles.css`, `app.js`, `curriculum.js`, `progress.js`, `labs.js`, `v14.js`, `manifest.webmanifest`, `service-worker.js`, `assets/icon.svg`, `docs/PLAY-STORE.md`.

Licença: ainda não definida. Defina uma licença antes de aceitar contribuições externas.

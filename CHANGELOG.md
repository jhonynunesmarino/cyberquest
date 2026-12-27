# Changelog

## 2.2.0-beta — 2026-12-27
- Kit beta com roteiros para Android/iOS e navegadores móveis/desktop, checklist local e status informativo sem alegar testes físicos concluídos.
- Formulário local de bug com rascunho, exportação JSON e orientação para não incluir dados pessoais ou segredos.
- Duas unidades novas: Segurança mobile Android/iOS e Privacidade avançada e governança de dados (seis lições).
- Prova simulada iniciante com 12 questões, 15 minutos, resultado por área e aviso explícito de que não é certificação oficial.
- Meta semanal configurável em dias de estudo e lembrete opcional enquanto o app estiver aberto; sem push ou execução em segundo plano.
- Revisão editorial dos novos textos e documentação de compatibilidade/limitações.
- Aguardando execução da suíte e beta em aparelhos reais; o status não declara validação de campo.

# Changelog

## 2.1.0 — 2026-12-27
- Migração dos caminhos dinâmicos de renderização para createElement/textContent/replaceChildren, incluindo currículo, exercícios, revisão, estatísticas, conquistas, laboratórios, SIEM/OWASP, trilhas e casos de incidente.
- Adicionadas unidades de Segurança em APIs e Forense Digital Básica Simulada (seis lições novas).
- Desafio semanal temático com calendário mensal local, conclusão persistida no dispositivo e recompensa semanal única.
- Relatório de progresso em PDF gerado localmente no navegador, sem upload ou serviço externo.
- Módulos de Academia 1.4/1.5, incidentes, compartilhamento e recursos v2.1 passam a carregar sob demanda; cache PWA atualizado para v2.1.0.
- Testes anti-XSS, currículo, calendário, PDF, compatibilidade, lazy loading e orçamento de tamanho.
- Sem backend, telemetria, sincronização ou dados enviados pelo relatório.


## 2.0.0-rc.1 — 2026-12-27
- Revisão de segurança da importação JSON: limite de 1 MiB, limites de profundidade/nós/tamanho de string e bloqueio de chaves de protótipo e padrões HTML/script.
- CSP inicial por meta tag, script-src self, bloqueio de objetos, restrições de base/formulários/conexões e política de referrer.
- Auditoria automatizada ampliada de acessibilidade, com foco em landmarks, nomes acessíveis, foco, movimento reduzido e contraste.
- Página de novidades, checklist final, release notes e pacote editorial Play Store.
- Fontes HTML/SVG de mockups conceituais para screenshots; não substituem capturas reais.
- Plano de monetização com cenários ilustrativos, hipóteses e custos. Sem anúncios, Billing ou Premium ativos.
- Candidato técnico; pentest externo, testes reais e revisão manual de acessibilidade permanecem pendentes.


## 1.9.0 — 2026-12-27 (beta)
- Versão beta no rodapé e workflow de publicação contínua do GitHub Pages para pushes em main, condicionado à configuração Pages → GitHub Actions.
- Cartão de progresso PNG gerado no navegador via Canvas, sem upload; compartilhamento nativo e download alternativo.
- Link de convite público informativo, sem rastreamento ou recompensas por indicação.
- Indicador online/offline; cache PWA v1.9.0 inclui módulo v19.js. Fila adaptativa combina revisões vencidas e erros recentes.
- Foco visível reforçado e auditoria automatizada de contraste WCAG para cores principais/secundárias.
- Textos de divulgação para Instagram, TikTok, YouTube e roteiro em docs/marketing/.


## 1.7.0 — concluída e validada
- Central de revisão inteligente combina itens SRS vencidos e exercícios de lições com erros recentes, deduplica a fila e respeita meta local de 5/10/20 itens.
- Sessão curta apresenta resumo de acertos/itens e concede até 5 XP uma única vez por dia.
- Validação de importação inclui meta, data e resumo de revisão.
- Dois modelos de exercícios gerados foram revisados (completar e ordenar), alterando 100 definições geradas em 50 lições; explicações pedagógicas permanecem obrigatórias.
- Cobertura automatizada adicionada para fila, deduplicação, meta/importação, anti-farm, clareza dos exercícios e sintaxe de todos os módulos JavaScript. GitHub Actions executou `npm test` com sucesso: 85 testes declarados.

## 1.8.0 — 2026-12-27 (beta)
- Onboarding inicial com meta diária, nível autodeclarado e tour curto; escolhas não apagam progresso nem concedem XP.
- Meta diária configurável (10/20/30 XP), com indicador sincronizado e compatibilidade com progresso legado.
- Sons opcionais, desligados por padrão, sem dependências externas e respeitando movimento reduzido.
- Área Beta com feedback exportável/copiável e checklist manual persistido localmente.
- Scripts com `defer`, cache PWA versionado e módulo v1.8 pré-armazenado.
- Revisão pedagógica inicial e limites documentados; revisão profissional independente permanece necessária.


## 1.7.0 — 2026-12-27
- Cinco lições práticas: redes sociais, golpes PIX/bancários simulados, trabalho remoto, backup/recuperação e IA/deepfakes defensivos.
- Missões diárias e semanais com datas UTC, atividades únicas e recompensas anti-farm.
- Modo desafio opcional de 60 segundos, sem penalidade na trilha normal e com uma tentativa diária.
- Mascote original CyberSentinela, dicas contextuais e celebrações.
- Preparação TWA documentada: exemplo de Digital Asset Links, Bubblewrap/PWABuilder, AAB e checklist de testes.
- Testes automatizados e cache offline atualizados. Nenhuma chave foi gerada.

# Changelog

## 1.6.0 — 2026-12-27
- Landing Grátis/Premium demonstrativa com FAQ e preço explicitamente hipotético; checkout, Billing e cobrança continuam inativos.
- Páginas legais de privacidade/termos e documentação adicional em `docs/PRIVACIDADE.md`, com campos do controlador e contato a preencher.
- Ficha de preparação Play Store em pt-BR, com descrições honestas, categoria, classificação preliminar e checklist de assets/screenshots.
- Guia AdMob documenta conta, IDs reais, SDK, consentimento e declarações pendentes; nenhum SDK, ID, anúncio ou conta foi configurado.
- Quatro casos avançados fictícios no módulo v1.6 e seis novos casos defensivos no laboratório existente: phishing, ransomware, cloud, backup, privilégio e token de fornecedor.
- Recompensas dos seis casos novos integradas ao sistema de laboratório e à allowlist de importação; repetição não concede XP.
- GitHub Pages preparado para servir na raiz e em subpasta, com caminhos relativos, escopo do service worker e cache versionado v1.6.0; ativação manual documentada sem presumir que esteja ativo.
- Auditoria estática de foco visível, contraste selecionado, semântica ARIA da meta diária, alvos de toque com altura mínima de 44 px e orçamento de tamanho dos arquivos.
- Testes automatizados para cenários, anti-farm, validação de progresso, manifest, caminhos relativos, cache, acessibilidade e tamanho dos arquivos.
- Auditoria estrutural automatizada do banco de questões; revisão pedagógica/factual independente continua pendente.

## 1.5.0 — 2026-12-27
- Trilhas avançadas, avaliação por competência, relatório local e correção de temporada UTC.

## 1.4.0 — 2026-12-27
- Simuladores de rede, SIEM, OWASP, temporadas, certificado interno e melhorias de acessibilidade.

## 1.3.0 — 2026-12-27
- Terminal fictício, investigações e desafios OWASP defensivos.

## 1.2.0 — 2026-12-27
- Repetição espaçada, backup JSON validado e cenários simulados.

## 1.1.0 — 2026-12-27
- Correções de currículo, exercícios, progressão e recursos offline.

## 1.0.0 — 2026-12-27
- PWA base, currículo inicial e gamificação.

# Changelog

## 1.9.0 — 2026-12-27 (beta)
- Versão beta exibida no rodapé; workflow de publicação contínua do GitHub Pages adicionado para pushes em main, condicionado à configuração Pages → GitHub Actions.
- Cartão de progresso PNG gerado no navegador via Canvas, sem upload; compartilhamento nativo quando suportado e download alternativo.
- Link de convite público com parâmetro informativo, sem rastreamento, afiliados ou recompensas por indicação.
- Indicador online/offline; recursos estáticos pré-cacheados e fila inteligente usa revisões vencidas e erros recentes existentes.
- Reforço de foco visível e auditoria automatizada de contraste WCAG para cores principais e secundárias.
- Textos de divulgação para Instagram, TikTok, YouTube e roteiro de vídeo em docs/marketing/.
- Limitação: deploy real depende da configuração GitHub Pages em Settings; validação final após merge.


## 1.7.0 — implementação funcional publicada; validação pendente
- Central de revisão inteligente combina itens SRS vencidos e exercícios de lições com erros recentes, deduplica a fila e respeita meta local de 5/10/20 itens.
- Sessão curta apresenta resumo de acertos/itens e concede até 5 XP uma única vez por dia.
- Validação de importação inclui meta, data e resumo de revisão.
- Dois modelos de exercícios gerados foram revisados (completar e ordenar), alterando 100 definições geradas em 50 lições; explicações pedagógicas permanecem obrigatórias.
- Cobertura automatizada adicionada; `npm test` ainda precisa ser executado no clone antes da aprovação final. Versão mantida como parcial até essa confirmação.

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

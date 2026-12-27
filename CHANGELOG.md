# Changelog

## 1.4.0 — 2026-12-27
- Validação rigorosa de importação dos campos de laboratório: tipos, limites, IDs conhecidos, coerência de XP e conquistas; compatibilidade com backups antigos.
- Corrigido estado de missão concluída para não exibir objetivo `undefined`.
- Conquistas expandidas com descrições, barra e progresso numérico.
- Melhorias de teclado e acessibilidade: retorno/armadilha de foco no diálogo, Escape, estados aria de navegação/abas e foco visível.
- Evitada reconstrução da trilha a cada resposta; inicialização lazy dos laboratórios preservada.
- Mais três missões de terminal e dois casos OWASP defensivos; cache offline v1.4.
- Testes automatizados para validação, conquistas, acessibilidade, renderização e cenários.


## 1.3.0 — 2026-12-27
- Terminal Linux simulado em sistema de arquivos fictício, com lista restrita de comandos e missões guiadas verificáveis.
- Casos de investigação com linha do tempo, eventos fictícios e decisões explicadas.
- Desafios OWASP conceituais para identificar falhas e escolher correções defensivas, sem exploração real.
- XP de laboratório separado, integrado ao XP geral, com recompensas únicas e conquistas específicas.
- Testes Node.js para isolamento do terminal, objetivos, incidentes, OWASP e anti-farm.
- Novo cache offline para o módulo labs.js e interface responsiva com estados acessíveis.


## 1.2.0 — 2026-12-27
- Repetição espaçada por exercício: acertos ampliam intervalos (1, 3, 7, 14, 30 e 60 dias); erros antecipam a revisão para 10 minutos.
- Migração transparente do estado v1.1 para esquema v2, preservando XP, gemas, vidas, sequência e lições concluídas.
- Exportação/importação de progresso JSON com validação de campos, IDs e fila de revisão.
- Três cenários simulados adicionais: QR phishing, correlação de autenticação/logs e suspeita de exfiltração.
- Testes automatizados Node.js em `tests/` para currículo, vencibilidade, recompensas, desbloqueio, SRS e importação.
- Foco visível, mensagens aria-live, controles de backup acessíveis, redução de movimento e cache offline atualizado.


## 1.1.0 — 2026-12-27
- Corrigido o currículo: quatro exercícios coerentes por lição, com respostas e explicações explícitas.
- Opções e etapas são embaralhadas; verdadeiro/falso usa respostas literais e preencher aceita conceito-chave.
- XP e gemas somente na primeira conclusão; revisão concede 5 XP e nenhuma gema.
- Corrigido desbloqueio para validar a unidade anterior.
- Removidas fontes remotas; fontes do sistema funcionam offline.
- Ícones PNG 192x192 e 512x512 adicionados ao manifest e cache.


## 1.0.0 — 2026-12-27
- Criada a experiência CyberQuest independente dentro de `cyberquest/`.
- PWA responsiva com manifest, service worker e cache offline essencial.
- Currículo inicial com 13 unidades e 39 lições em português.
- Motor de exercícios com múltipla escolha, verdadeiro/falso, ordenação e completar.
- Cenários simulados de phishing, análise de logs e resposta a incidentes.
- XP, níveis, sequência diária, vidas, gemas, meta diária, estatísticas, conquistas e revisão de erros.
- Tela de planos com anúncios placeholder e Premium demonstrativo, sem cobrança.
- Documentação de preparação para Play Store, privacidade, TWA/Capacitor, AAB, AdMob e Billing.
- Progresso local via localStorage; nenhuma integração de terceiros ativa.

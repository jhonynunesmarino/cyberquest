# Changelog

## 1.5.0 — 2026-12-27
- Trilhas práticas avançadas de SOC, segurança web, redes e hardening Linux, com etapas ordenadas e recompensa única.
- Avaliação de competências independente em quatro áreas; cada questão considera a resposta mais recente, sem farm de pontuação.
- Relatório local de evolução com XP, lições, laboratórios, trilhas, competências e recomendações; prévia e exportação JSON.
- Interface responsiva, estados acessíveis, sem backend ou comparação fictícia entre alunos.
- Engine `v15.js` e cache PWA versionado para uso offline.
- Correção de temporada: cálculo trimestral usa calendário UTC, independente do fuso local; recompensa permanece única por atividade e trimestre.
- Normalização do progresso v1.5 por IDs/etapas conhecidos; respostas e níveis de competência são recalculados a partir das escolhas registradas.
- Relatório ampliado com progresso individual de cada trilha e recomendações por competência.
- Barras de competência com semântica ARIA e respostas selecionadas anunciadas por leitores de tela.
- Testes automatizados para fronteiras trimestrais em `America/Sao_Paulo` e `Pacific/Honolulu`, normalização de progresso e relatório.


## 1.4.0 — 2026-12-27
- Validação rigorosa do estado de laboratório importado: tipos, limites, IDs conhecidos e coerência de XP/conquistas, preservando backups v1.2/v1.3.
- Corrigido o estado de missão concluída para não exibir `undefined` como próximo objetivo.
- Conquistas expandidas com descrição, barra de progresso e contagem visível.
- Auditoria de teclado e acessibilidade: foco inicial/retorno, contenção de foco, Escape, estados ARIA e foco visível; revisão da paleta escura e movimento reduzido.
- Evitada reconstrução da lista de unidades a cada resposta; inicialização lazy dos laboratórios mantida.
- Três missões de terminal e dois desafios OWASP defensivos adicionados.
- Simulador visual e offline do caminho DNS → TCP → TLS → HTTP, com etapas, direção dos pacotes e explicação das proteções por camada.
- Centro SIEM com eventos fictícios, filtros por severidade/origem/usuário/texto, correlação e triagem orientada.
- Desafios OWASP em três etapas: evidência, identificação da falha e correção defensiva.
- Temporadas trimestrais e placar pessoal local, sem backend, rede social ou jogadores fictícios.
- Certificado interno com código de verificação local, explicitamente sem validade oficial ou assinatura digital.
- Revisão de acessibilidade/desempenho: skip link, foco visível, regiões de estado, redução de movimento, layout mobile e testes estáticos.
- Compatibilidade aditiva com progresso v1.3 e cache PWA atualizado.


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

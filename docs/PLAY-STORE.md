# Preparação para Google Play Store

Este repositório contém uma PWA web. **Não é um AAB e não está pronto para envio imediato.** A publicação depende de decisões legais, testes, configuração de conta, empacotamento e revisão do Google. Os requisitos podem mudar; confira sempre a documentação oficial vigente.

## 1. Conta de desenvolvedor
1. Leia os [termos do Play Console](https://support.google.com/googleplay/android-developer/answer/6112435).
2. Crie a conta de desenvolvedor Google Play, conclua a verificação de identidade e pague a taxa aplicável exibida pelo Google.
3. Escolha tipo de conta adequado (pessoal/organização), dados de contato e perfil público.
4. Contas pessoais novas podem ter requisitos adicionais de teste fechado antes da produção. Consulte o painel para os requisitos atuais.

## 2. Publicar a PWA na web
1. Hospede a raiz deste repositório em HTTPS (GitHub Pages ou hospedagem equivalente).
2. Confirme manifest, ícone, escopo, service worker, navegação offline e instalação em Android/desktop.
3. Faça testes reais em Chrome, Safari/iOS e navegadores de desktop. iOS usa fluxo “Adicionar à Tela de Início”; o suporte PWA varia entre versões.
4. Configure domínio, HTTPS, cabeçalhos e monitoramento. O cache atual é básico e não substitui testes de atualização.

## 3. Android: TWA ou Capacitor
**Trusted Web Activity (TWA):** use Bubblewrap/Android Browser Helper para empacotar a PWA. Configure domínio verificado, Digital Asset Links em `/.well-known/assetlinks.json`, package name e certificado de assinatura. Verifique o site no navegador Android.

**Capacitor:** alternativa quando forem necessários recursos nativos. Crie projeto Android, configure o WebView e plugins necessários, políticas de permissões e armazenamento. Revise a experiência offline e links externos.

Não misture TWA e Capacitor sem uma decisão arquitetural. Avalie manutenção, acessibilidade e comportamento em aparelhos reais.

## 4. Gerar AAB e testar
1. Configure identificador de pacote definitivo e versionamento.
2. Configure assinatura segura; mantenha keystore e senhas fora do Git.
3. Gere Android App Bundle (AAB) em ambiente Android/Gradle conforme o fluxo TWA ou Capacitor escolhido.
4. Teste instalação, atualização, links, offline, rotação, acessibilidade, telas pequenas, retorno de pagamento e falhas de rede.
5. Envie primeiro para teste interno/fechado; valide crashes, ANR, desempenho e políticas antes de produção.

## 5. Rascunho de política de privacidade — revisar antes de publicar
**Responsável pelo app:** [NOME/RAZÃO SOCIAL E CONTATO]. **Última revisão:** [DATA].

CyberQuest é um aplicativo educacional de cibersegurança. Na versão atual, XP, gemas, lições concluídas e preferências são armazenados localmente no navegador/dispositivo usando localStorage. Não há conta, backend, sincronização, analytics, publicidade servida ou processamento de pagamento implementados nesta versão. O progresso pode ser apagado ao limpar os dados do navegador.

Antes de adicionar serviços de terceiros, o responsável deverá atualizar este documento para informar dados coletados, finalidade, base legal, retenção, compartilhamentos, transferências internacionais, controles de segurança e canal para solicitações dos titulares. Para exercer direitos previstos na LGPD, contate [CANAL DE PRIVACIDADE]. Esta minuta não é aconselhamento jurídico e não deve ser publicada sem revisão jurídica e preenchimento dos campos.

## 6. Ficha da loja — rascunho
- **Nome:** CyberQuest — Academia Digital
- **Resumo:** Aprenda cibersegurança com missões, simulações defensivas e desafios em português.
- **Descrição:** Trilha educativa com fundamentos de segurança, senhas, phishing, redes, Linux, criptografia, segurança web, malware, logs, resposta a incidentes, nuvem, LGPD e carreira. Exercícios fictícios e conteúdo defensivo. O progresso é salvo localmente.
- **Categoria sugerida:** Educação.
- **Contato e site:** [PREENCHER].
- **Capturas de tela, ícone final e arte promocional:** produzir a partir da versão real testada.
- Não afirmar certificação, proteção antivírus, parceria ou recursos que não existam.

## 7. Classificação indicativa e políticas
Preencha o questionário de classificação de conteúdo no Play Console com respostas fiéis ao app. Declare corretamente simulações de phishing e conteúdo de segurança. Revise políticas de conteúdo, segurança de dados, público-alvo/crianças, permissões, propriedade intelectual, funcionalidade mínima e metadados. A classificação final é atribuída pelo processo aplicável, não por este projeto.

## 8. AdMob (não integrado)
- Criar conta AdMob e cadastrar o app real após elegibilidade.
- Criar unidades de anúncio no painel oficial; nunca inserir IDs inventados ou de outro app.
- Substituir os espaços visuais identificados como placeholder somente depois de integrar SDK/mediador oficialmente suportado.
- Usar anúncios de teste durante desenvolvimento, respeitar consentimento e requisitos de privacidade (incluindo regras regionais/EEE quando aplicáveis).
- Declarar publicidade e coleta de dados com precisão no Play Console e na política de privacidade.
- A versão atual **não carrega anúncios**.

## 9. Compras e Premium (não integrado)
A tela Premium é demonstrativa e não processa pagamentos. Para monetizar Android, implementar Google Play Billing Library ou solução aprovada, produtos/assinaturas configurados no Play Console, validação segura de compras, restauração, cancelamento, estados pendentes e testes de licença. Não confiar apenas em uma flag local para conceder benefícios pagos. O acesso Premium de demonstração não é uma assinatura.

## Checklist pré-envio
- [ ] Responsável legal e política de privacidade revisados.
- [ ] Termos, contato, classificação e declarações de dados preenchidos.
- [ ] Ícones PNG nos tamanhos exigidos e recursos gráficos finais.
- [ ] Domínio/assetlinks verificados (se TWA).
- [ ] AAB assinado e versionado.
- [ ] Testes em dispositivos reais e trilhas de teste concluídas.
- [ ] AdMob/Billing integrados e testados, se usados.
- [ ] Revisão de acessibilidade, segurança, conteúdo e políticas.
- [ ] Envio e análise no Play Console. **A aprovação nunca é garantida.**

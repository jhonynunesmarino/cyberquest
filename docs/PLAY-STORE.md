# Ficha de preparação — Google Play Store

**Estado:** rascunho editorial para v1.6.0. Não é uma publicação nem garante aprovação. A PWA ainda precisa de empacotamento Android (TWA ou Capacitor), testes reais, conta de desenvolvedor e revisão das políticas vigentes.

## Ficha da loja (pt-BR)

- **Título sugerido:** CyberQuest — Academia Digital
- **Nome curto:** CyberQuest
- **Descrição curta:** Aprenda cibersegurança com missões e simulações defensivas em português.
- **Categoria sugerida:** Educação.
- **Classificação indicativa preliminar:** provavelmente 3+ / conteúdo geral, sujeita ao questionário IARC oficial. Não declarar classificação final antes do resultado do Play Console.
- **Público:** pessoas interessadas em fundamentos de cibersegurança; definir faixa etária e público-alvo no Console conforme o produto final.
- **Preço:** gratuito na versão atual. Premium é apenas demonstração local, sem cobrança ou assinatura.
- **Site esperado após ativação do Pages:** https://jhonynunesmarino.github.io/cyberquest/ (não afirmar que está ativo sem conferir Settings → Pages).
- **Contato do desenvolvedor:** [PREENCHER NOME/RAZÃO SOCIAL E E-MAIL DE SUPORTE].

### Descrição longa sugerida

Conheça a CyberQuest, uma academia digital para aprender fundamentos de cibersegurança em português, com lições curtas, exercícios e laboratórios simulados.

**Aprenda conceitos essenciais**
- Confidencialidade, integridade e disponibilidade.
- Senhas, autenticação multifator e boas práticas de contas.
- Reconhecimento e tratamento defensivo de phishing.
- Redes, Linux, criptografia e segurança de aplicações.
- Logs, triagem de alertas e resposta a incidentes.
- Noções de nuvem, privacidade e LGPD.

**Pratique em ambientes fictícios**
- Terminal Linux simulado com comandos limitados e arquivos inventados.
- Análise de eventos e linhas do tempo de incidentes.
- Casos de phishing, autenticação, ransomware simulado, armazenamento cloud, backups e privilégios.
- Desafios conceituais de segurança web com foco em prevenção e correção.

A evolução é registrada localmente no navegador/dispositivo. A versão atual não oferece conta, sincronização, suporte profissional, certificação oficial ou proteção antivírus. Não há anúncios servidos nem compras implementadas.

### Checklist de recursos gráficos e screenshots

- [ ] Ícone de alta resolução: PNG 512 × 512 px, conforme especificação atual do Play Console.
- [ ] Imagem de destaque (feature graphic): 1024 × 500 px.
- [ ] Pelo menos duas capturas reais de telefone, sem mockup enganoso, mostrando tela inicial e lição/laboratório.
- [ ] Capturas adicionais de tablet, se declarar suporte otimizado para tablets.
- [ ] Mostrar trilhas avançadas, relatório local e casos simulados.
- [ ] Verificar legibilidade e remover dados pessoais/de teste.
- [ ] Vídeo promocional opcional, somente se representar a versão publicada.
- [ ] Confirmar formatos, dimensões e limites atuais no Play Console.

## Preparação Android

1. Escolher TWA (Bubblewrap) ou Capacitor; não misturar abordagens sem necessidade.
2. Definir package name, versão, assinatura e domínio HTTPS.
3. Para TWA, configurar Digital Asset Links em `/.well-known/assetlinks.json` e validar certificado.
4. Gerar AAB em ambiente Android e manter keystore/segredos fora do Git.
5. Testar instalação, atualização, navegação, offline, links externos, telas pequenas, acessibilidade e desempenho.
6. Fazer teste interno/fechado antes de solicitar produção.

## Declarações e revisão antes do envio

- [ ] Política de privacidade publicada em URL acessível e revisada juridicamente.
- [ ] Formulário de Segurança dos Dados preenchido conforme a versão final e SDKs integrados.
- [ ] Questionário IARC respondido no Play Console; usar o resultado atribuído.
- [ ] Público-alvo, conteúdo, anúncios e acesso declarados corretamente.
- [ ] Direitos sobre marca, ícones, textos e imagens verificados.
- [ ] Informações de suporte, contato e site preenchidas.
- [ ] Testes de estabilidade, acessibilidade, segurança e desempenho documentados.

**Não prometer** certificação reconhecida, proteção contra ataques, monitoramento em tempo real, sincronização, anúncios ou pagamentos enquanto esses recursos não existirem. A aprovação depende do Google e das políticas vigentes.

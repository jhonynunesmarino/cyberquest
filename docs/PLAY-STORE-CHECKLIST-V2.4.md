# Checklist de preparação para Google Play — v2.4.0

Este documento separa artefatos preparados de validações externas ainda não executadas. Marque um item somente após obter evidência verificável.

## Produto e versão
- [x] Nome, descrição e diferenciais sem promessas de proteção absoluta ou certificação.
- [x] Limitações documentadas: progresso local, sem conta/sincronização, sem antivírus/monitoramento e currículo educacional em pt-BR.
- [x] Documentação TWA e orientações de publicação existentes em `docs/TWA-ANDROID.md`.
- [ ] Aprovar release estável v2.4.0 e criar tag anotada após CI verde.

## Build Android / TWA
- [ ] Confirmar domínio HTTPS e disponibilidade pública do site final.
- [ ] Configurar Digital Asset Links com package name e fingerprint SHA-256 reais.
- [ ] Gerar AAB assinada com chave de upload sob controle do responsável.
- [ ] Conferir versão/versionCode, ícones, splash screen, nome e comportamento offline.
- [ ] Instalar build de teste em aparelhos Android reais e verificar navegação, teclado, links externos e retorno.
- [ ] Executar teste interno/fechado no Play Console antes de produção.

## Listagem da loja
- [ ] Confirmar título, descrição curta/longa e categoria no Play Console.
- [ ] Criar capturas de tela reais da build final em dispositivos suportados.
- [ ] Criar feature graphic e ícone de loja nos formatos e dimensões exigidos na data do envio.
- [ ] Preencher contato de suporte com endereço de e-mail válido e monitorado.
- [ ] Definir público-alvo e classificação etária com respostas reais ao questionário IARC.

## Privacidade e políticas
- [ ] Publicar política de privacidade acessível por URL pública e preencher responsável/contato.
- [ ] Revisar SDKs, permissões, armazenamento local e fluxos reais da build.
- [ ] Preencher Data Safety de acordo com o comportamento efetivo; não copiar declarações antigas sem revisão.
- [ ] Declarar anúncios/compras apenas se estiverem efetivamente presentes na build enviada.
- [ ] Revisar políticas vigentes de dados, conteúdo, anúncios, público-alvo e requisitos técnicos do Android/Play.
- [ ] Garantir que as descrições não prometam proteção, certificação ou resultados que o produto não oferece.

## Acessibilidade e qualidade
- [ ] Testar TalkBack, tamanho de fonte, zoom, contraste, orientação e navegação por teclado.
- [ ] Testar Android de entrada e versões suportadas; registrar modelo, SO, navegador e resultado.
- [ ] Revisar inglês/espanhol em toda a interface; as lições continuam em pt-BR e isso deve permanecer explícito.
- [ ] Validar atualização, instalação limpa, cache PWA e preservação do progresso em upgrade.

## Evidências antes de publicar
- [ ] URL do artefato AAB e hash SHA-256.
- [ ] Número da versão, package name, certificado de assinatura e fingerprint.
- [ ] Links da política de privacidade e da listagem de teste.
- [ ] Capturas reais, resultados de testes e aprovação final do responsável.

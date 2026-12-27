# Preparação Android com Trusted Web Activity

O CyberQuest continua sendo uma PWA HTTPS. Esta versão documenta o empacotamento; não gera keystore, AAB, package ID definitivo, fingerprint ou publicação.

## Pré-requisitos
1. Origem: https://jhonynunesmarino.github.io/cyberquest/
2. Manifest, ícones, service worker e navegação responsiva válidos.
3. Definir package ID final (exemplo ilustrativo: `br.com.seudominio.cyberquest`).
4. Criar e guardar keystore fora do repositório, com backup seguro. Nunca versionar chave, senha ou alias.
5. Registrar o SHA-256 do certificado que assina o app distribuído. Com Play App Signing, conferir o certificado de assinatura do app no Play Console; não presumir que seja o certificado de upload.

## Digital Asset Links
`docs/twa/assetlinks.json.example` é somente modelo. Após definir package ID e certificado, publicar em `/.well-known/assetlinks.json` da origem real. Usar relation `delegate_permission/common.handle_all_urls`, namespace `android_app`, package_name exato e fingerprint SHA-256 real. Não publicar valores ilustrativos. Validar o endpoint com o verificador oficial.

## Bubblewrap
1. Instalar Node.js LTS e Bubblewrap CLI conforme documentação oficial.
2. Em ambiente local: `bubblewrap init --manifest https://jhonynunesmarino.github.io/cyberquest/manifest.webmanifest`.
3. Conferir package ID, origem, ícones, nome, versão, orientação e escopo.
4. Configurar assinatura local com credenciais do proprietário, fora do Git.
5. Após assetlinks real validado, gerar release AAB e conferir assinatura, versionCode e navegação.

## PWABuilder
1. Abrir https://www.pwabuilder.com/ e informar a URL pública.
2. Corrigir diagnósticos do manifest/service worker.
3. Escolher pacote Android/TWA e definir package ID, versão, ícones e origem.
4. Baixar e inspecionar o projeto gerado.
5. Configurar assinatura local, gerar AAB e validar antes do Play Console.

## Checklist antes do AAB/loja
- [ ] TWA verificada e teste negativo com fingerprint inválido.
- [ ] Links internos/externos, voltar, rotação, teclado, safe areas e retomada.
- [ ] Service worker, atualização, offline e persistência local.
- [ ] TalkBack, fonte ampliada, contraste, foco e navegação por teclado.
- [ ] Android mínimo/atual, telas variadas, rede lenta e sem rede.
- [ ] Instalação, atualização, reinstalação e migração de versão.
- [ ] Assinatura AAB, versionCode/versionName, política, Data safety e classificação etária.
- [ ] Teste interno/fechado antes de produção.

Referências: https://github.com/GoogleChromeLabs/bubblewrap · https://www.pwabuilder.com/ · https://developer.chrome.com/docs/android/trusted-web-activity/ · https://developers.google.com/digital-asset-links/v1/getting-started · https://support.google.com/googleplay/android-developer/answer/9842756

Não há garantia de aprovação. Nenhuma chave ou AAB foi gerado nesta etapa.

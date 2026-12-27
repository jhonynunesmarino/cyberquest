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
- 13 unidades / 39 lições sobre fundamentos CIA, senhas/MFA, phishing, redes, Linux, criptografia, OWASP, malware, logs/SIEM, incidentes, nuvem, LGPD e carreira.
- Exercícios de múltipla escolha, verdadeiro/falso, ordenar etapas e completar conceito; cenários simulados de phishing, logs e resposta a incidentes.
- Feedback explicativo, XP, nível, sequência diária, vidas, gemas, meta diária, revisão, estatísticas e conquistas.
- Progresso salvo localmente via localStorage.
- Tela Grátis/Premium com placeholders de anúncio e demonstração Premium sem cobrança.

## Segurança e limitações
Todos os cenários são fictícios e defensivos. Não há exploração ou acesso a sistemas reais, backend, contas, sincronização, analytics, publicidade ativa, compras ou certificação. O progresso fica no dispositivo/navegador. A revisão de erros é manual e simples, não um algoritmo adaptativo completo de repetição espaçada. A recuperação de vidas ocorre ao virar o dia local. O suporte PWA varia entre plataformas e versões.

## Publicação
Consulte [docs/PLAY-STORE.md](docs/PLAY-STORE.md) para hospedagem HTTPS, TWA/Capacitor, AAB, privacidade, ficha da loja, classificação, AdMob e Billing. A aprovação depende de testes e políticas externas e não é garantida.

## Estrutura
`index.html`, `styles.css`, `app.js`, `curriculum.js`, `manifest.webmanifest`, `service-worker.js`, `assets/icon.svg`, `docs/PLAY-STORE.md`.

Licença: ainda não definida. Defina uma licença antes de aceitar contribuições externas.

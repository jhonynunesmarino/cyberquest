# CyberQuest v2.0 — notas de versão (candidato)

**Versão:** 2.0.0-rc.1  
**Estado:** release candidate; ainda não é lançamento na Google Play.

## Segurança
- Importação JSON limitada por tamanho e estrutura, com bloqueio de chaves perigosas e conteúdo com padrões HTML/script.
- CSP inicial restringindo scripts à própria origem, bloqueando plugins/objetos e restringindo base, formulários e conexões.
- Política de referrer mais restritiva.
- Cache PWA atualizado para o candidato v2.0.

## Acessibilidade
- Auditoria automatizada ampliada para landmarks, idioma, skip link, nomes acessíveis, foco, movimento reduzido e contraste.
- Requisitos estruturais encontrados cobertos por testes.

## Lançamento
- Página pública de novidades.
- Checklist final, textos de loja e fontes HTML/SVG de mockups.
- Cenários transparentes de monetização e custos, sem promessas de renda.

## Limitações conhecidas
- A CSP por meta não substitui headers de resposta; GitHub Pages não oferece configuração livre de headers.
- Não há pentest externo nem certificação WCAG.
- Capturas SVG são mockups de conceito; a Play Store exige capturas reais da build final.
- Não há conta, sincronização, AdMob, cobrança Premium ou publicação Play Store.

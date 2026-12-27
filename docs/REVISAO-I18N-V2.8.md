# Revisão de qualidade de interface en/es — v2.8

## Resultado automatizado
A rotina compara chaves obrigatórias, valores vazios e ausência de locale. As novas chaves da unidade v2.8 foram preenchidas em inglês e espanhol; as chaves base anteriores foram preservadas.

## Revisão editorial focal
- Consistência: “AI Security / Seguridad en IA”, “human review / revisión humana”, “least privilege / privilegio mínimo”, “prompt injection”.
- Clareza: instruções curtas e orientadas a ações defensivas; explicações distinguem risco, impacto e controle.
- Privacidade: instruções explícitas para não inserir segredos, credenciais ou dados pessoais.
- Limite conhecido: o catálogo histórico usa fallback para strings sem tradução e substituição de frases; exige revisão humana completa em navegador e por falantes proficientes antes de declarar cobertura editorial total.
- Conteúdo pedagógico do currículo principal permanece em pt-BR; não afirmar que todas as lições estão traduzidas.

## Critérios para fechamento editorial
1. Executar auditoria automatizada de todas as chaves.
2. Percorrer cada tela em en e es, incluindo erros, estados vazios e diálogos.
3. Conferir placeholders, leitores de tela, truncamento mobile e pluralização.
4. Obter revisão de falantes proficientes e registrar escopo com consentimento.
5. Corrigir lacunas e repetir os testes.

Automação comprova cobertura estrutural, não naturalidade ou validação por falante nativo.

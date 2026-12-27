# Beta v1.8 — revisão pedagógica inicial

A auditoria editorial prioriza precisão conceitual, linguagem adequada a iniciantes, resposta proporcional e cenários fictícios/defensivos.

- HTTPS/TLS protege o canal e permite autenticar o endpoint conforme validação do certificado; não comprova honestidade do site.
- Hash é diferente de criptografia. SHA-256 isolado não é adequado para armazenar senhas; use funções próprias para derivação de senha, com parâmetros atuais.
- Alertas SIEM e sequências de login são indícios para triagem contextual, não confirmação automática de comprometimento.
- Backup auxilia recuperação/disponibilidade, mas controles de integridade e proteção contra alteração também importam.
- Em incidentes, preservar evidências, acionar responsáveis e conter proporcionalmente; evitar ações impulsivas/destrutivas.

Limite: a validação estrutural automatizada não comprova correção factual. Uma revisão independente por profissional de segurança e educador, com testes de compreensão, permanece necessária antes de lançamento amplo.

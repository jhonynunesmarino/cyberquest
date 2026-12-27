# Auditoria automatizada de acessibilidade — v2.0

## Cobertura automatizada adicionada
- Documento em pt-BR, viewport e landmark main.
- Link para pular ao conteúdo e landmark de navegação nomeado.
- Campos de formulário com nome acessível via label associado ou aria-label.
- Controles de diálogo com role/aria-modal e botão de fechamento nomeado.
- Foco visível para controles, navegação e links.
- Preferência prefers-reduced-motion.
- Contraste WCAG calculado para tokens principais/secundários e combinações de texto sobre fundo/painel.
- Alvos de toque mínimos de 44 px para controles centrais.

## Critérios
- Texto comum: pelo menos 4,5:1.
- Texto grande: pelo menos 3:1.
- Contraste AAA é desejável, não prometido para todos os componentes.

## Limitações
A verificação do repositório é estática e não equivale a axe-core/Accessibility Insights executado em navegador. Não mede estados dinâmicos, ordem de foco real, zoom/reflow, contraste de todos os estados hover/disabled, leitor de tela, navegação por switch ou experiência com TalkBack/VoiceOver. Não afirmar WCAG 2.2 AA certificada.

## Validação manual obrigatória antes da loja
- [ ] Navegar todas as telas apenas com teclado; verificar ordem, foco e retorno de foco em modais.
- [ ] TalkBack em Android e VoiceOver em iOS, incluindo perguntas, alertas e formulários.
- [ ] Zoom 200% e 400%, orientação paisagem e viewport estreita.
- [ ] Alto contraste, escala de fonte do sistema e movimento reduzido.
- [ ] Testar com pessoa com deficiência e registrar achados/correções.

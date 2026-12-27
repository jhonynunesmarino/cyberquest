# Acessibilidade — checklist v1.7.0

## Verificações de código
- Link para pular ao conteúdo principal e foco visível com contorno de alto destaque.
- Elementos interativos principais têm alvos de toque ampliados.
- Modal de lição implementa retorno de foco, fechamento por Escape e contenção de Tab.
- Feedbacks de resposta e status usam regiões `aria-live`.
- Mascote e ilustrações informativas possuem texto alternativo; ícones decorativos devem permanecer ocultos de leitores de tela.
- Laboratórios usam botões e campos nativos, com rótulos e estados textuais.

## Validação manual ainda necessária
- Percorrer todas as telas e laboratórios apenas com teclado (Tab, Shift+Tab, Enter, Espaço e Escape), verificando ordem e ausência de armadilhas.
- Testar contraste real de todos os estados (normal, hover, foco, desabilitado, erro e sucesso) com ferramenta WCAG.
- Testar leitor de tela real (NVDA + Firefox/Chrome e TalkBack + Chrome), incluindo anúncios dinâmicos dos laboratórios.
- Verificar zoom de 200%/400%, orientação móvel, reflow e tamanhos de texto do sistema.
- Validar foco após navegação entre views e após abrir/fechar cada diálogo.

Nenhum teste com dispositivo Android físico ou leitor de tela real foi executado nesta entrega. A existência de atributos ARIA e testes DOM não comprova conformidade WCAG.

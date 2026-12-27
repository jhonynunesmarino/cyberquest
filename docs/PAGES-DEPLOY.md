# GitHub Pages — publicação v1.9

O repositório inclui workflow .github/workflows/pages.yml para publicar o conteúdo estático do main usando GitHub Actions após cada push e manualmente via Actions.

## Ativação necessária no GitHub

1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Confirme que a execução **Deploy CyberQuest to GitHub Pages** concluiu com sucesso.
4. Verifique a página pública, o rodapé v1.9.0-beta, o carregamento dos arquivos v19.js e o cache PWA cyberquest-shell-v1.9.0.

O workflow automatiza os deploys, mas não consegue substituir uma configuração inicial de Pages desativada ou bloqueada pelas permissões do repositório. Não afirmar publicação concluída até a execução de deploy e a conferência do site.

URL esperada: https://jhonynunesmarino.github.io/cyberquest/

# Checklist final de lançamento — CyberQuest v2.0

## Produto e qualidade
- [ ] Muse validar a versão candidata em navegador desktop e Android físico.
- [ ] Executar todos os testes CI e confirmar zero falhas.
- [ ] Testar instalação PWA, atualização de cache, primeiro carregamento offline e recuperação após atualização.
- [ ] Testar exportação/importação de backup válido, corrompido, acima de 1 MiB e payload malicioso.
- [ ] Fazer revisão manual de todos os sinks DOM e dependências.
- [ ] Executar DAST/pentest independente e corrigir achados críticos/altos.
- [ ] Medir Lighthouse/Core Web Vitals em aparelho de entrada.
- [ ] Testar TalkBack, teclado, zoom e movimento reduzido.

## Privacidade, jurídico e monetização
- [ ] Preencher nome/razão social, canal de suporte e contato do controlador.
- [ ] Publicar política de privacidade/termos em URL estável e revisar LGPD/CDC com profissional.
- [ ] Definir faixa etária e responder IARC conforme produto real.
- [ ] Confirmar inventário de dados, SDKs, retenção e formulário Data Safety.
- [ ] Não integrar anúncios até ter conta, consentimento aplicável, IDs reais e declaração correta.
- [ ] Não ativar Premium sem Billing validado no servidor e termos/preço claros.

## Play Store
- [ ] Escolher TWA ou Capacitor e documentar package name.
- [ ] Gerar chave de assinatura fora do Git; configurar backup seguro.
- [ ] Configurar Digital Asset Links se TWA.
- [ ] Gerar AAB assinado e validar em trilha interna/fechada.
- [ ] Capturar telas reais de aparelho; mockups vetoriais do repositório são apenas fontes de layout, não screenshots finais.
- [ ] Conferir ícone, feature graphic, screenshots, classificação, público-alvo e URLs.
- [ ] Revisar políticas Google Play vigentes e enviar somente após testes.

## Publicação
- [ ] Aprovação final do responsável do produto.
- [ ] Criar tag de release e notas definitivas.
- [ ] Monitorar falhas e canal de suporte sem coletar dados excessivos.
- [ ] Ter plano de rollback e comunicação de incidentes.

**Estado:** candidato técnico/editorial. Nenhuma conta foi criada, nenhum app foi enviado à loja e nenhuma monetização foi ativada.

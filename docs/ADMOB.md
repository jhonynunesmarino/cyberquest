# Preparação AdMob — CyberQuest

**Estado na v1.6.0: não integrado.** Não foram criadas contas, apps, unidades ou IDs. Nenhum anúncio é carregado nesta versão; o espaço na interface é somente um placeholder visual.

## O que falta antes de anúncios reais

1. **Responsável e decisão de produto:** definir entidade responsável, público-alvo, países, formatos e frequência.
2. **Conta oficial:** criar e validar uma conta Google AdMob em nome do responsável e concluir os requisitos de pagamento/verificação aplicáveis. Esta entrega não cria a conta.
3. **Cadastrar o app real:** registrar o aplicativo na plataforma suportada e confirmar elegibilidade.
4. **IDs verdadeiros:** criar unidades no painel oficial e usar somente os IDs reais correspondentes ao app. Não inserir IDs inventados, exemplos ou de outro aplicativo.
5. **Integração técnica:** escolher SDK e fluxo oficialmente suportados pelo empacotamento TWA/Capacitor ou plataforma nativa. Inserir um ID em HTML não transforma esta PWA em um app com anúncios.
6. **Anúncios de teste:** usar unidades/dispositivos de teste oficiais durante o desenvolvimento. Nunca clicar em anúncios reais para testar.
7. **Consentimento e privacidade:** avaliar Google User Messaging Platform (UMP) e requisitos por região, incluindo EEE/Reino Unido quando aplicáveis, além das regras brasileiras pertinentes. Obter revisão jurídica.
8. **Atualizar declarações:** revisar política de privacidade, Segurança dos Dados, público-alvo, classificação e disclosures do Play Console antes de habilitar.
9. **Testar e monitorar:** validar formatos, frequência, acessibilidade, falhas de rede e conformidade com as políticas vigentes.

## IDs e segredos

- App ID AdMob: **não configurado**.
- IDs de unidades (banner/interstitial/rewarded): **não configurados**.
- Não usar valores fictícios como substitutos.
- Não versionar credenciais, chaves privadas ou dados de pagamento no repositório.

## Premium

O botão Premium atual é demonstração local. Não remove anúncios reais, não processa pagamento e não representa assinatura. Uma monetização futura exige integração de compras separada, restauração, cancelamento, estados pendentes e validação confiável.

## Critério para ativar

Não habilitar anúncios até concluir conta e elegibilidade, IDs reais, integração SDK, consentimento aplicável, política atualizada, declarações da loja e testes em builds reais. Aprovação de conta/anúncios depende do fornecedor e não é garantida.

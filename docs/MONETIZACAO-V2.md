# Monetização — cenários transparentes para CyberQuest

## Princípios
- O app atual continua gratuito e sem anúncios servidos ou cobrança.
- Premium é hipótese de produto, não oferta ativa. Preço de referência para simulação: R$ 9,90/mês.
- Anúncios somente em áreas identificadas e com consentimento/declarações adequadas quando exigidos. Sem intersticiais agressivos, anúncios em lições críticas ou venda de dados.
- Premium remove espaços publicitários; não prometer vantagens que não estejam implementadas.
- Não contar com receita antes de existir aprovação, SDK, consentimento, faturamento, suporte e conformidade.

## Premissas do modelo
Cenários mensais ilustrativos; isto não é uma previsão:
- eCPM representa receita estimada por mil impressões efetivamente servidas, não por usuário.
- Impressões servidas = usuários ativos gratuitos × impressões potenciais por dia × dias ativos/mês × taxa de preenchimento.
- Receita de anúncios = impressões servidas / 1.000 × eCPM.
- Assinaturas Premium = MAU × conversão × R$ 9,90.
- Para estimar líquido de Premium, o modelo reserva 15% para taxa de loja/processamento e 10% para tributos/reembolsos/ajustes. São hipóteses simplificadas; a taxa real depende do programa, país, enquadramento, contrato e regras fiscais. Não é cálculo contábil.
- Usuários Premium são excluídos da base com anúncios.

## Cenários

| Cenário | MAU | Conversão Premium | Premium | Gratuitos | Dias ativos | Fill | eCPM hipotético | Anúncios/mês | Receita ads | Premium bruto | Premium após reservas* | Total estimado |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Conservador | 1.000 | 1% | 10 | 990 | 18 | 55% | R$ 3 | 19.602 | R$ 58,81 | R$ 99,00 | R$ 74,25 | R$ 133,06 |
| Base | 5.000 | 3% | 150 | 4.850 | 20 | 70% | R$ 8 | 135.800 | R$ 1.086,40 | R$ 1.485,00 | R$ 1.113,75 | R$ 2.200,15 |
| Otimista | 10.000 | 5% | 500 | 9.500 | 22 | 80% | R$ 12 | 334.400 | R$ 4.012,80 | R$ 4.950,00 | R$ 3.712,50 | R$ 7.725,30 |

*Após reservas hipotéticas de 15% + 10% sobre Premium. Total estimado soma anúncios + Premium após reservas; não subtrai custos fixos/variáveis nem remuneração do trabalho.

## Custos mensais e únicos a prever

| Item | Faixa de planejamento | Observação |
|---|---:|---|
| GitHub Pages | R$ 0 incremental no uso atual | Sujeito a limites/termos da plataforma; não inclui domínio. |
| Domínio próprio | R$ 5–15/mês equivalente | Renovação anual; depende do TLD e registrador. |
| E-mail de suporte | R$ 0–30/mês | Pode começar com caixa existente, se apropriado. |
| Monitoramento/analytics privacy-first | R$ 0–50/mês | Opcional; minimizar dados e cumprir privacidade. |
| Conteúdo, revisão e acessibilidade | R$ 0–300+/mês | Estimativa de caixa para serviços pontuais; tempo do fundador não incluído. |
| Google Play Console | US$ 25 uma vez | Taxa de cadastro reportada pelo Google; confirmar valor e condições atuais no momento do cadastro. |
| Empacotamento Android/assinatura | Variável | Ferramentas podem ser gratuitas; suporte, certificados e manutenção consomem tempo. |
| Contabilidade, jurídico e tributos | Cotação local | Não presumir custo zero; depende do modelo e da jurisdição. |

## Ponto de equilíbrio
Use a fórmula: custo mensal total ÷ contribuição líquida média por assinante. Com R$ 9,90 e reservas hipotéticas de 25%, a contribuição simplificada seria R$ 7,43 por assinante/mês, antes de suporte, chargebacks e custos variáveis. Exemplo: R$ 300 de custos exigiriam aproximadamente 41 assinantes ativos. A receita de anúncios pode reduzir esse ponto, mas é volátil.

## Recomendação operacional
1. Validar retenção e satisfação com beta gratuito antes de introduzir anúncios.
2. Medir apenas métricas agregadas e necessárias, com aviso/consentimento quando aplicável.
3. Testar Premium com lista de espera ou pesquisa de intenção; não simular checkout como cobrança.
4. Só implementar Billing após validação de compra no servidor, política de cancelamento, reembolso, suporte e revisão fiscal/jurídica.
5. Fazer revisão mensal de eCPM, fill, churn, conversão, custos e reclamações; desligar formatos que prejudiquem aprendizagem ou acessibilidade.

## Riscos e limites
eCPM, fill, conversão, retenção, elegibilidade de anúncios, regras de loja e tributos podem variar muito. Os números não são promessa, garantia, orçamento fechado ou orientação contábil. Não vender dados pessoais nem criar anúncios falsos, IDs de demonstração que pareçam reais ou depoimentos inventados.

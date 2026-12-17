# Calculadora de Impostos da Empresa

Página: `calculadora-de-impostos.html` — HTML, CSS e JavaScript puro, roda no navegador, sem servidor.

## O que faz
- Atividade por categoria com busca por palavra (comércio, e-commerce, indústria, restaurante, software/SaaS, consultoria, saúde, beleza, serviços, construção, transporte, educação).
- Faturamento mensal, folha de pagamento (Fator R), estado/cidade, ICMS/ISS estimados editáveis, margem de lucro e créditos.
- Comparação ao vivo de MEI, Simples Nacional (Anexos I–V, fórmula da alíquota efetiva), Lucro Presumido e Lucro Real simplificado, com gráfico de barras e destaque do menor valor no cenário.
- Cenário separado da reforma tributária 2027: CBS 10,4% + IBS 0,1% na nota (referência cheia da CBS: 10,5%), com créditos informados pelo usuário.
- Dicas legais conforme o perfil, salvar simulações no aparelho, copiar texto, imprimir/PDF e perguntas frequentes.

## Onde atualizar quando a lei mudar
No começo do `<script>` da página, objeto `TAXAS` comentado em português:
- `TAXAS.simples`: faixas, alíquotas e parcelas a deduzir dos Anexos I a V.
- `TAXAS.mei`: salário mínimo, limite anual e valores fixos.
- `TAXAS.presumido` e `TAXAS.real`: IRPJ, CSLL, PIS e COFINS.
- `TAXAS.reforma2027`: CBS/IBS de referência.
- `ATIVIDADES`: anexo, presunção e imposto local de cada atividade.
- `ICMS_UF`: alíquota interna aproximada por estado.

## Limites honestos
É estimativa educacional, não substitui contador. Não considera sublimite detalhado, substituição tributária, benefícios fiscais específicos, créditos reais de ICMS, folha detalhada nem CNAE exato. Salário mínimo do MEI usado: R$ 1.621 (atualizar quando o novo valor virar decreto oficial).

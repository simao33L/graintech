/* =========================================================================
   GRAINTECH — js/dados-materiais.js
   Base de dados dos materiais do Elevador 332.

   TODOS os valores abaixo estão como null (pendente). Nenhum dado técnico
   foi inventado. Preencha com os dados reais fornecidos pela Cargill/equipe.

   Convenção:
   - Campos numéricos: { valor: number|null, unidade: string|null, status: string|null }
   - Campos descritivos: { texto: string|null, status: string|null }
   - metricas: lista de { nome, valor, unidade }
   ========================================================================= */

window.DADOS_MATERIAIS = {
  "farelo-moido": {
    nome: "Farelo de soja moído",
    umidade:               { valor: null, unidade: null, status: null },
    granulometria:         { valor: null, unidade: null, status: null },
    "densidade-aparente":  { valor: null, unidade: null, status: null },
    "caracteristicas-fisicas":   { texto: null, status: null },
    "comportamento-transporte":  { texto: null, status: null },
    processo:              { texto: null, status: null },
    "impactos-elevador":   { texto: null, status: null },
    "metricas-operacionais": { status: null, itens: [] }
  },

  "farelo-peletizado": {
    nome: "Farelo de soja peletizado",
    umidade:               { valor: null, unidade: null, status: null },
    granulometria:         { valor: null, unidade: null, status: null },
    "densidade-aparente":  { valor: null, unidade: null, status: null },
    "caracteristicas-fisicas":   { texto: null, status: null },
    "comportamento-transporte":  { texto: null, status: null },
    processo:              { texto: null, status: null },
    "impactos-elevador":   { texto: null, status: null },
    "metricas-operacionais": { status: null, itens: [] }
  }
};

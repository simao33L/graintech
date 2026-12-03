/* =========================================================================
   GRAINTECH — js/dados-materiais.js
   Dados do Elevador 332 e dos farelos de soja.

   FONTE: documento "Dados_Cargill.pdf" (itens 1.1, 1.2, 1.3 e Pontos críticos).

   Regras:
   - Os valores estão como texto, exatamente no formato do PDF (vírgula decimal).
   - valor: null  = o PDF deixou a célula em branco (pendente). A interface
     mostra "A definir" — nada é inventado.
   - origem = coluna "ORIGEM" do PDF (Material, Estudos, Ficha técnica,
     Suposição ou Cálculos). "Suposição" não é medição: a tela destaca isso.
   - numero = versão numérica, usada somente para comparar com a meta.
   ========================================================================= */

window.DADOS_MATERIAIS = {

  /* Meta e capacidade de projeto (documentação inicial do projeto / PDF 1.2) */
  meta: {
    capacidadeMinima: 90,      // t/h — meta mínima estabelecida
    capacidadeNominal: 100,    // t/h — capacidade de projeto (ficha técnica)
    unidade: "t/h",
    arquivoFonte: "Dados_Cargill.pdf"
  },

  /* Nomes de exibição */
  materiais: {
    "farelo-moido":      { nome: "Farelo de soja moído" },
    "farelo-peletizado": { nome: "Farelo de soja peletizado" }
  },

  /* ---------------------------------------------------------------------
     PARÂMETROS POR MATERIAL
     grupo define em qual cartão do painel o parâmetro aparece:
       umidade | densidade | capacidade | granulometria |
       fisicas | comportamento | metricas
     Todos os parâmetros também aparecem na tabela do comparativo.
     --------------------------------------------------------------------- */
  parametros: [
    /* ----- 1.1 Caracterização dos farelos ----- */
    { id: "densidade", nome: "Densidade", grupo: "densidade", unidade: "kg/m³", origem: "Material",
      nota: "O farelo peletizado transporta 160 g a mais por litro.",
      valores: { "farelo-moido": "520", "farelo-peletizado": "680" } },

    { id: "umidade", nome: "Umidade", grupo: "umidade", unidade: "%", origem: "Estudos",
      valores: { "farelo-moido": "11", "farelo-peletizado": "10,25" } },

    { id: "particulas", nome: "Partículas", grupo: "granulometria", origem: "Estudos",
      valores: { "farelo-moido": "Menores", "farelo-peletizado": "Maiores" } },

    { id: "distribuicao", nome: "Distribuição", grupo: "granulometria", origem: "Estudos",
      valores: { "farelo-moido": "Homogêneas", "farelo-peletizado": "Heterogêneas" } },

    { id: "aglomerados", nome: "Tendência a formação de aglomerados", grupo: "fisicas", origem: "Estudos",
      valores: { "farelo-moido": "Muita", "farelo-peletizado": "Pouca" } },

    { id: "aderencia", nome: "Aderência a superfícies", grupo: "fisicas", origem: "Estudos",
      valores: { "farelo-moido": null, "farelo-peletizado": null } },          // em branco no PDF

    { id: "escoamento", nome: "Escoamento", grupo: "comportamento", origem: "Estudos",
      valores: { "farelo-moido": null, "farelo-peletizado": null } },          // em branco no PDF

    { id: "fluidez", nome: "Fluidez", grupo: "comportamento", origem: "Estudos",
      valores: { "farelo-moido": "Menos fluido", "farelo-peletizado": "Mais fluido" } },

    { id: "enchimento", nome: "Eficiência de enchimento", grupo: "metricas", unidade: "%", origem: "Estudos",
      valores: { "farelo-moido": "90", "farelo-peletizado": "92,3" } },

    { id: "descarga", nome: "Eficiência de descarga", grupo: "metricas", unidade: "%", origem: "Estudos",
      valores: { "farelo-moido": "92,74", "farelo-peletizado": "93" } },

    /* ----- 1.3 Cálculos da capacidade inicial ----- */
    { id: "volume-preenchido", nome: "Volume efetivamente preenchido", grupo: "comportamento", unidade: "l", origem: "Cálculos",
      valores: { "farelo-moido": "6,3", "farelo-peletizado": "6,314" } },

    { id: "massa-caneca", nome: "Massa por caneca", grupo: "comportamento", unidade: "kg", origem: "Cálculos",
      valores: { "farelo-moido": "3,276", "farelo-peletizado": "4,2935" } },

    { id: "vazao-volumetrica", nome: "Vazão volumétrica", grupo: "metricas", unidade: "m³/h", origem: "Cálculos",
      valores: { "farelo-moido": "145,152", "farelo-peletizado": "145,475" } },

    { id: "vazao-massica", nome: "Vazão mássica teórica", grupo: "metricas", unidade: "t/h", origem: "Cálculos",
      valores: { "farelo-moido": "75,48", "farelo-peletizado": "98,92" } },

    { id: "capacidade-efetiva", nome: "Capacidade efetiva", grupo: "capacidade", unidade: "t/h", origem: "Cálculos",
      valores: { "farelo-moido": "70,00", "farelo-peletizado": "92,00" },
      numero:  { "farelo-moido": 70,     "farelo-peletizado": 92 } }
  ],

  /* ---------------------------------------------------------------------
     1.2 LEVANTAMENTO DOS DADOS DO ELEVADOR (igual para os dois materiais)
     --------------------------------------------------------------------- */
  equipamento: [
    { id: "modelo",            nome: "Modelo",                        valor: null,   unidade: null,        origem: "Ficha técnica" },  // em branco no PDF
    { id: "cap-nominal",       nome: "Capacidade nominal",            valor: "100",  unidade: "t/h",       origem: "Ficha técnica" },
    { id: "canecas-metro",     nome: "Quantidade de canecas",         valor: "4",    unidade: "por metro", origem: "Ficha técnica" },
    { id: "espacamento",       nome: "Espaçamento das canecas",       valor: "0,25", unidade: "m",         origem: "Ficha técnica" },
    { id: "volume-total",      nome: "Volume total das canecas",      valor: "10,7", unidade: "l",         origem: "Suposição" },
    { id: "volume-util",       nome: "Volume útil das canecas",       valor: "7",    unidade: "l",         origem: "Suposição" },
    { id: "velocidade-total",  nome: "Velocidade total",              valor: "2",    unidade: "m/s",       origem: "Ficha técnica" },
    { id: "velocidade-util",   nome: "Velocidade útil",               valor: "1,6",  unidade: "m/s",       origem: "Suposição" },
    { id: "frequencia",        nome: "Frequência de passagem",        valor: "6,4",  unidade: "canecas/s", origem: "Cálculos" },
    { id: "aproveitamento",    nome: "Fator de aproveitamento",       valor: "65,42",unidade: "%",         origem: "Cálculos" }
  ],

  /* ---------------------------------------------------------------------
     PONTOS CRÍTICOS (texto do PDF, usados como referência no painel)
     --------------------------------------------------------------------- */
  pontosCriticos: [
    { id: "alimentacao", titulo: "Regularidade da alimentação",
      texto: "Vazão atual constante de 70 t/h de farelo moído, por conta da capacidade do elevador. Estabelecer uma alimentação compatível com a capacidade necessária e propor monitoramento da vazão. Há variação da quantidade de material fornecida entre os dois farelos." },
    { id: "escoamento", titulo: "Escoamento do material",
      texto: "Evitar condições de armazenamento que favoreçam a formação de aglomerados. Investigar pontos de acúmulo e aderência às superfícies." },
    { id: "descarga", titulo: "Eficiência da descarga",
      texto: "Tentar diminuir a umidade.",
      pergunta: "Há algum sistema de controle automático da vazão e dispositivo para evitar obstruções?" }
  ]
};

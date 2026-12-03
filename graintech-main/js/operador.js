/* =========================================================================
   GRAINTECH — js/operador.js
   Lógica do painel do operador (Elevador 332).

   Fluxo:
   1. Operador seleciona um material (radio "material").
   2. Este script lê window.DADOS_MATERIAIS (js/dados-materiais.js).
   3. Preenche indicadores, métricas e destaca a coluna no comparativo.
   4. Trocar de material atualiza tudo sem recarregar a página.

   Regras de exibição:
   - valor null  -> "A definir" (o PDF deixou em branco).
   - Nada é inventado: as únicas contas feitas aqui são as diferenças entre a
     capacidade efetiva e a meta (90 t/h) / capacidade nominal (100 t/h).
   - Todo texto é inserido com textContent (sem innerHTML).
   ========================================================================= */
(function () {
  "use strict";

  var DADOS = window.DADOS_MATERIAIS;
  var SEM_DADO = "A definir";
  var MATERIAL_NENHUM = "nenhum";

  /* ---------- Referências do DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };

  var el = {
    radios: document.querySelectorAll('input[name="material"]'),
    btnLimpar: $("btn-limpar-selecao"),
    resumo: $("material-selecionado"),
    painel: $("painel-informacoes"),
    nomeInfo: $("informacoes-material-nome"),
    statusInfo: $("informacoes-status-dados"),
    estadoMaterial: $("estado-material"),
    estadoDados: $("estado-comunicacao"),
    comparativoCorpo: $("comparativo-corpo"),
    comparativoStatus: $("comparativo-status"),
    tabela: $("tabela-comparativo"),
    relogio: $("relogio-painel"),
    data: $("data-painel")
  };

  /* ---------- Utilidades ---------- */
  function criar(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) { n.className = classe; }
    if (texto !== undefined && texto !== null) { n.textContent = texto; }
    return n;
  }

  function limpar(no) {
    while (no.firstChild) { no.removeChild(no.firstChild); }
  }

  function temValor(v) { return v !== null && v !== undefined && v !== ""; }

  function formatar(numero) {
    return numero.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function parametrosDoGrupo(grupo) {
    return DADOS.parametros.filter(function (p) { return p.grupo === grupo; });
  }

  function parametro(id) {
    return DADOS.parametros.filter(function (p) { return p.id === id; })[0];
  }

  function cartao(indicador) {
    return document.querySelector('[data-indicador="' + indicador + '"]');
  }

  function campo(raiz, nome) {
    return raiz.querySelector('[data-campo="' + nome + '"]');
  }

  /* ---------- Itens de lista (cartões com data-lista="itens") ---------- */
  function criarItem(nome, valor, unidade, origem, tipo) {
    var vazio = !temValor(valor);
    var li = criar("li", "item");
    if (vazio) { li.setAttribute("data-vazio", "true"); }
    if (origem) { li.setAttribute("data-origem", origem); }
    if (tipo) { li.setAttribute("data-tipo", tipo); }

    li.appendChild(criar("span", "item__nome", nome));

    var v = criar("span", "item__valor", vazio ? SEM_DADO : valor);
    if (!vazio && unidade) { v.appendChild(criar("span", "item__unidade", "\u00A0" + unidade)); }
    li.appendChild(v);

    if (origem) { li.appendChild(criar("span", "item__origem", "Origem: " + origem)); }
    return li;
  }

  function preencherLista(indicador, itens, textoStatus) {
    var c = cartao(indicador);
    var ul = c.querySelector('[data-lista="itens"]');
    limpar(ul);
    itens.forEach(function (i) { ul.appendChild(i); });
    campo(c, "status").textContent = textoStatus;
  }

  function resumoStatus(params, material) {
    var pend = params.filter(function (p) { return !temValor(p.valores[material]); }).length;
    return pend === 0 ? "Dados completos" : pend + (pend === 1 ? " item pendente" : " itens pendentes");
  }

  /* ---------- Cartões numéricos ---------- */
  function preencherNumerico(indicador, param, material) {
    var c = cartao(indicador);
    var valor = param.valores[material];
    var elValor = campo(c, "valor");

    elValor.textContent = temValor(valor) ? valor : "—";
    elValor.setAttribute("data-vazio", temValor(valor) ? "false" : "true");
    campo(c, "unidade").textContent = temValor(valor) && param.unidade ? param.unidade : "";
    campo(c, "nota").textContent = param.nota || "";
    campo(c, "status").textContent = "Origem: " + param.origem;
    return c;
  }

  /* Capacidade efetiva x meta mínima / capacidade nominal (única conta da tela) */
  function situacaoCapacidade(material) {
    var p = parametro("capacidade-efetiva");
    var c = preencherNumerico("capacidade-efetiva", p, material);
    var cap = p.numero[material];
    var meta = DADOS.meta.capacidadeMinima;
    var dif = cap - meta;
    var un = DADOS.meta.unidade;

    if (dif < 0) {
      c.setAttribute("data-situacao", "abaixo");
      campo(c, "nota").textContent = formatar(Math.abs(dif)) + " " + un + " abaixo da meta mínima (" + meta + " " + un + ")";
    } else {
      c.setAttribute("data-situacao", "acima");
      campo(c, "nota").textContent = formatar(dif) + " " + un + " acima da meta mínima (" + meta + " " + un + ")";
    }
    return { capacidade: cap, meta: meta, nominal: DADOS.meta.capacidadeNominal };
  }

  function impactos(material) {
    var cap = parametro("capacidade-efetiva").numero[material];
    var meta = DADOS.meta.capacidadeMinima;
    var nominal = DADOS.meta.capacidadeNominal;
    var un = DADOS.meta.unidade;
    var difMeta = cap - meta;
    var difNominal = nominal - cap;

    return [
      criarItem("Capacidade efetiva", formatar(cap), un, "Cálculos"),
      criarItem(
        "Em relação à meta mínima (" + meta + " " + un + ")",
        (difMeta < 0 ? "−" : "+") + formatar(Math.abs(difMeta)),
        un, null, difMeta < 0 ? "atencao" : "ok"
      ),
      criarItem(
        "Em relação à capacidade nominal (" + nominal + " " + un + ")",
        "−" + formatar(difNominal), un, null, "atencao"
      )
    ];
  }

  /* ---------- Cartões em lista a partir de parâmetros ---------- */
  function itensDoGrupo(grupo, material) {
    return parametrosDoGrupo(grupo).map(function (p) {
      return criarItem(p.nome, p.valores[material], p.unidade, p.origem);
    });
  }

  function preencherEquipamento() {
    var itens = DADOS.equipamento.map(function (e) {
      return criarItem(e.nome, e.valor, e.unidade, e.origem);
    });
    preencherLista("processo", itens, "Dados do equipamento · iguais para os dois materiais");
  }

  /* ---------- Métricas operacionais ---------- */
  function preencherMetricas(material) {
    var c = cartao("metricas-operacionais");
    var ul = $("lista-metricas");
    var params = parametrosDoGrupo("metricas");
    limpar(ul);

    params.forEach(function (p) {
      var v = p.valores[material];
      var li = criar("li", "metrica");
      li.setAttribute("data-metrica", p.id);
      if (!temValor(v)) { li.setAttribute("data-vazio", "true"); }

      li.appendChild(criar("span", "metrica__nome", p.nome));
      var valor = criar("span", "metrica__valor", temValor(v) ? v : "—");
      if (temValor(v) && p.unidade) { valor.appendChild(criar("span", "metrica__unidade", "\u00A0" + p.unidade)); }
      li.appendChild(valor);
      li.appendChild(criar("span", "metrica__origem", "Origem: " + p.origem));
      ul.appendChild(li);
    });
    campo(c, "status").textContent = resumoStatus(params, material);
  }

  /* ---------- Comparativo (construído uma única vez) ---------- */
  function criarCelula(param, material) {
    var v = param.valores[material];
    var td = criar("td", null, temValor(v) ? v : SEM_DADO);
    td.setAttribute("data-material", material);
    if (!temValor(v)) { td.setAttribute("data-vazio", "true"); }
    else if (param.unidade) { td.appendChild(criar("span", "item__unidade", "\u00A0" + param.unidade)); }
    return td;
  }

  function montarComparativo() {
    limpar(el.comparativoCorpo);
    var pendentes = 0;

    DADOS.parametros.forEach(function (p) {
      var tr = criar("tr");
      tr.setAttribute("data-parametro", p.id);
      tr.appendChild(criar("th", null, p.nome));
      tr.firstChild.setAttribute("scope", "row");
      tr.appendChild(criarCelula(p, "farelo-moido"));
      tr.appendChild(criarCelula(p, "farelo-peletizado"));
      tr.appendChild(criar("td", "comparativo__origem", p.origem));
      el.comparativoCorpo.appendChild(tr);

      ["farelo-moido", "farelo-peletizado"].forEach(function (m) {
        if (!temValor(p.valores[m])) { pendentes += 1; }
      });
    });

    if (pendentes === 0) {
      el.comparativoStatus.textContent = "Dados completos";
      el.comparativoStatus.className = "etiqueta etiqueta--ok";
    } else {
      el.comparativoStatus.textContent = pendentes + " células pendentes";
      el.comparativoStatus.className = "etiqueta etiqueta--pendente";
    }
  }

  function destacarColuna(material) {
    el.tabela.querySelectorAll("[data-material]").forEach(function (celula) {
      if (celula.getAttribute("data-material") === material) {
        celula.setAttribute("data-selecionado", "true");
      } else {
        celula.removeAttribute("data-selecionado");
      }
    });
  }

  /* ---------- Atualização principal ---------- */
  function atualizarPainel(material) {
    preencherNumerico("umidade", parametro("umidade"), material);
    preencherNumerico("densidade", parametro("densidade"), material);
    situacaoCapacidade(material);

    var gran = parametrosDoGrupo("granulometria");
    preencherLista("granulometria", itensDoGrupo("granulometria", material), resumoStatus(gran, material));

    var fis = parametrosDoGrupo("fisicas");
    preencherLista("caracteristicas-fisicas", itensDoGrupo("fisicas", material), resumoStatus(fis, material));

    var comp = parametrosDoGrupo("comportamento");
    preencherLista("comportamento-transporte", itensDoGrupo("comportamento", material), resumoStatus(comp, material));

    preencherLista("impactos-elevador", impactos(material), "Calculado a partir de Dados_Cargill.pdf");
    preencherMetricas(material);

    /* Status do painel: completo ou parcial */
    var todos = DADOS.parametros;
    var pend = todos.filter(function (p) { return !temValor(p.valores[material]); }).length;
    el.statusInfo.textContent = pend === 0 ? "Dados completos" : "Parcial · " + pend + (pend === 1 ? " pendente" : " pendentes");
    el.statusInfo.className = "etiqueta " + (pend === 0 ? "etiqueta--ok" : "etiqueta--pendente");
  }

  function aplicarMaterial(chave) {
    var valido = chave && DADOS.materiais[chave];
    var material = valido ? chave : MATERIAL_NENHUM;
    var nome = valido ? DADOS.materiais[chave].nome : "Nenhum";

    el.painel.setAttribute("data-material", material);
    el.resumo.setAttribute("data-material", material);
    el.resumo.textContent = nome;
    el.nomeInfo.textContent = valido ? nome : "—";

    /* LED e texto do cabeçalho */
    var led = el.estadoMaterial.querySelector(".led");
    el.estadoMaterial.querySelector('[data-campo="valor"]').textContent = valido ? nome : "Não selecionado";
    led.className = "led " + (valido ? "led--ok" : "led--inativo");
    el.estadoMaterial.setAttribute("data-estado", valido ? "ok" : "inativo");

    if (valido) { atualizarPainel(material); }
    destacarColuna(material);

    document.dispatchEvent(new CustomEvent("graintech:material-alterado", {
      detail: { material: material, dados: valido ? DADOS.parametros.map(function (p) {
        return { id: p.id, nome: p.nome, valor: p.valores[material], unidade: p.unidade || null, origem: p.origem };
      }) : null }
    }));
  }

  /* ---------- Estado do cabeçalho: dados carregados ---------- */
  function marcarDadosCarregados() {
    var led = el.estadoDados.querySelector(".led");
    el.estadoDados.querySelector('[data-campo="valor"]').textContent = "Carregados";
    led.className = "led led--ok";
    el.estadoDados.setAttribute("data-estado", "ok");
  }

  function marcarDadosAusentes() {
    el.estadoDados.querySelector('[data-campo="valor"]').textContent = "Indisponíveis";
    el.estadoDados.querySelector(".led").className = "led led--aviso";
    el.estadoDados.setAttribute("data-estado", "aviso");
  }

  /* ---------- Relógio ---------- */
  function atualizarRelogio() {
    var agora = new Date();
    el.relogio.textContent = agora.toLocaleTimeString("pt-BR");
    el.data.textContent = agora.toLocaleDateString("pt-BR");
  }

  /* ---------- Inicialização ---------- */
  function iniciar() {
    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);

    if (!DADOS || !DADOS.parametros) {
      marcarDadosAusentes();
      return;
    }

    marcarDadosCarregados();
    montarComparativo();
    preencherEquipamento();

    el.radios.forEach(function (radio) {
      radio.addEventListener("change", function () { aplicarMaterial(radio.value); });
    });

    el.btnLimpar.addEventListener("click", function () {
      el.radios.forEach(function (r) { r.checked = false; });
      aplicarMaterial(MATERIAL_NENHUM);
    });

    /* Mantém a tela coerente se o navegador restaurar a seleção (voltar/avançar) */
    var marcado = document.querySelector('input[name="material"]:checked');
    aplicarMaterial(marcado ? marcado.value : MATERIAL_NENHUM);
  }

  iniciar();
})();

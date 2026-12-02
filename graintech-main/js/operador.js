/* =========================================================================
   GRAINTECH — js/operador.js
   ESQUELETO DE INTEGRAÇÃO (a lógica completa será desenvolvida à parte).

   Este arquivo faz apenas o mínimo para a demonstração visual:
   - relógio do painel;
   - detectar o material selecionado e atualizar o estado visual;
   - emitir o evento "graintech:material-alterado" para a lógica futura.

   Pontos de extensão marcados com TODO.
   ========================================================================= */
(function () {
  "use strict";

  var NOMES = {
    "farelo-moido": "Farelo de soja moído",
    "farelo-peletizado": "Farelo de soja peletizado"
  };

  var el = {
    radios: document.querySelectorAll('input[name="material"]'),
    painel: document.getElementById("painel-informacoes"),
    resumo: document.getElementById("material-selecionado"),
    nomeInfo: document.getElementById("informacoes-material-nome"),
    estadoMaterial: document.getElementById("estado-material"),
    btnLimpar: document.getElementById("btn-limpar-selecao"),
    relogio: document.getElementById("relogio-painel"),
    data: document.getElementById("data-painel"),
    tabela: document.getElementById("tabela-comparativo")
  };

  /* Atualiza o estado visual para o material informado ("nenhum" limpa). */
  function aplicarMaterial(chave) {
    var selecionado = chave && NOMES[chave] ? chave : "nenhum";
    var nome = NOMES[selecionado] || "Nenhum";

    el.painel.setAttribute("data-material", selecionado);
    el.resumo.setAttribute("data-material", selecionado);
    el.resumo.textContent = nome;
    el.nomeInfo.textContent = selecionado === "nenhum" ? "—" : nome;

    var valorEstado = el.estadoMaterial.querySelector('[data-campo="valor"]');
    var led = el.estadoMaterial.querySelector(".led");
    valorEstado.textContent = selecionado === "nenhum" ? "Não selecionado" : nome;
    led.className = "led " + (selecionado === "nenhum" ? "led--inativo" : "led--ok");
    el.estadoMaterial.setAttribute("data-estado", selecionado === "nenhum" ? "inativo" : "ok");

    /* Destaca a coluna do material no comparativo */
    el.tabela.querySelectorAll("[data-material]").forEach(function (celula) {
      if (celula.getAttribute("data-material") === selecionado) {
        celula.setAttribute("data-selecionado", "true");
      } else {
        celula.removeAttribute("data-selecionado");
      }
    });

    /* TODO (integração): consultar window.DADOS_MATERIAIS[selecionado] e
       preencher os [data-campo] de cada .indicador dentro de
       #indicadores-material e as células de #tabela-comparativo. */

    document.dispatchEvent(new CustomEvent("graintech:material-alterado", {
      detail: { material: selecionado, dados: (window.DADOS_MATERIAIS || {})[selecionado] || null }
    }));
  }

  el.radios.forEach(function (radio) {
    radio.addEventListener("change", function () { aplicarMaterial(radio.value); });
  });

  el.btnLimpar.addEventListener("click", function () {
    el.radios.forEach(function (r) { r.checked = false; });
    aplicarMaterial("nenhum");
  });

  /* Relógio do painel (hora local do navegador) */
  function atualizarRelogio() {
    var agora = new Date();
    el.relogio.textContent = agora.toLocaleTimeString("pt-BR");
    el.data.textContent = agora.toLocaleDateString("pt-BR");
  }
  atualizarRelogio();
  setInterval(atualizarRelogio, 1000);

  aplicarMaterial("nenhum");
})();

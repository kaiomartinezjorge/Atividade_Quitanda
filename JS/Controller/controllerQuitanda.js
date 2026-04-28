document.addEventListener("DOMContentLoaded", function () {
  let estoque = new Estoque();
  let tela = new Interface();

  function atualizarTela() {
    tela.mostrarProdutos(estoque.produtos);
    tela.mostrarSelect(estoque.produtos);
    tela.mostrarHistorico(estoque.movimentacoes);
  }

  document.getElementById("btnCadastrar").onclick = function (e) {
    e.preventDefault();

    let nome = document.getElementById("inputNome").value.trim();
    let categoria = document.getElementById("inputCategoria").value;
    let preco = document.getElementById("inputPreco").value;
    let quantidade = document.getElementById("inputQuantidade").value;

    try {
      estoque.adicionar(nome, categoria, preco, quantidade);
      tela.mostrarMensagem("Produto cadastrado com sucesso!", "sucesso");

      document.getElementById("inputNome").value = "";
      document.getElementById("inputCategoria").value = "";
      document.getElementById("inputPreco").value = "";
      document.getElementById("inputQuantidade").value = "";

      atualizarTela();
    } catch (erro) {
      tela.mostrarMensagem(erro.message, "erro");
    }
  };

  document.getElementById("btnLimpar").onclick = function (e) {
    e.preventDefault();
    document.getElementById("inputNome").value = "";
    document.getElementById("inputCategoria").value = "";
    document.getElementById("inputPreco").value = "";
    document.getElementById("inputQuantidade").value = "";
  };

  document.getElementById("btnAtualizarEstoque").onclick = function (e) {
    e.preventDefault();

    let id = document.getElementById("selectProdutoMovimentacao").value;
    let preco = document.getElementById("inputPrecoAtualizacao").value;
    let quantidade = document.getElementById("inputQuantidadeEntrada").value;

    try {
      estoque.atualizarEstoque(id, preco, quantidade);
      tela.mostrarMensagem("Estoque atualizado com sucesso!", "sucesso");

      document.getElementById("selectProdutoMovimentacao").value = "";
      document.getElementById("inputPrecoAtualizacao").value = "";
      document.getElementById("inputQuantidadeEntrada").value = "";

      atualizarTela();
    } catch (erro) {
      tela.mostrarMensagem(erro.message, "erro");
    }
  };

  document.getElementById("btnRegistrarVenda").onclick = function (e) {
    e.preventDefault();

    let id = document.getElementById("selectProdutoVenda").value;
    let quantidade = document.getElementById("inputQuantidadeVenda").value;

    try {
      let total = estoque.registrarVenda(id, quantidade);
      tela.mostrarMensagem("Venda registrada! Total: R$ " + total.toFixed(2), "sucesso");

      document.getElementById("selectProdutoVenda").value = "";
      document.getElementById("inputQuantidadeVenda").value = "";

      atualizarTela();
    } catch (erro) {
      tela.mostrarMensagem(erro.message, "erro");
    }
  };

  atualizarTela();
});

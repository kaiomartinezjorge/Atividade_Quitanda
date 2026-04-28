class Interface {
  constructor() {
    this.divMensagem = document.getElementById("divMensagem");
    this.tbodyEstoque = document.getElementById("tbodyEstoque");
    this.tbodyHistorico = document.getElementById("tbodyHistorico");
    this.selectProdutoMovimentacao = document.getElementById("selectProdutoMovimentacao");
    this.selectProdutoVenda = document.getElementById("selectProdutoVenda");
  }

  mostrarMensagem(texto, tipo) {
    this.divMensagem.innerHTML = `<div class="alerta alerta-${tipo}">${texto}</div>`;

    if (tipo === "sucesso") {
      setTimeout(() => {
        this.divMensagem.innerHTML = "";
      }, 3000);
    }
  }

  mostrarProdutos(produtos) {
    this.tbodyEstoque.innerHTML = "";

    if (produtos.length === 0) {
      this.tbodyEstoque.innerHTML = "<tr><td colspan='4'>Nenhum produto cadastrado</td></tr>";
      return;
    }

    for (let i = 0; i < produtos.length; i++) {
      this.tbodyEstoque.innerHTML += `
        <tr>
          <td>${produtos[i].nome}</td>
          <td>${produtos[i].categoria}</td>
          <td>R$ ${produtos[i].preco.toFixed(2)}</td>
          <td>${produtos[i].quantidade}</td>
        </tr>
      `;
    }
  }

  mostrarSelect(produtos) {
    let opcoes = "<option value=''>Selecione um produto</option>";

    for (let i = 0; i < produtos.length; i++) {
      opcoes += `<option value="${produtos[i].id}">${produtos[i].nome} - ${produtos[i].quantidade} un.</option>`;
    }

    this.selectProdutoMovimentacao.innerHTML = opcoes;
    this.selectProdutoVenda.innerHTML = opcoes;
  }

  mostrarHistorico(movimentacoes) {
    this.tbodyHistorico.innerHTML = "";

    if (movimentacoes.length === 0) {
      this.tbodyHistorico.innerHTML = "<tr><td colspan='5'>Nenhuma movimentacao registrada</td></tr>";
      return;
    }

    for (let i = 0; i < movimentacoes.length; i++) {
      this.tbodyHistorico.innerHTML += `
        <tr>
          <td>${movimentacoes[i].data}</td>
          <td>${movimentacoes[i].tipo}</td>
          <td>${movimentacoes[i].produto}</td>
          <td>${movimentacoes[i].quantidade}</td>
          <td>${movimentacoes[i].detalhe} | Estoque atual: ${movimentacoes[i].estoqueAtual}</td>
        </tr>
      `;
    }
  }
}

class Estoque {
  constructor() {
    this.produtos = [];
    this.movimentacoes = [];
    this.proximoId = 1;
  }

  adicionar(nome, categoria, preco, quantidade) {
    if (nome === "" || categoria === "" || preco === "" || quantidade === "") {
      throw new Error("Preencha todos os campos!");
    }

    preco = Number(preco);
    quantidade = Number(quantidade);

    if (preco < 0) {
      throw new Error("Preco invalido!");
    }

    if (quantidade < 0) {
      throw new Error("Quantidade invalida!");
    }

    for (let i = 0; i < this.produtos.length; i++) {
      if (this.produtos[i].nome.toLowerCase() === nome.toLowerCase()) {
        throw new Error("Esse produto ja foi cadastrado!");
      }
    }

    this.produtos.push({
      id: this.proximoId,
      nome: nome,
      categoria: categoria,
      preco: preco,
      quantidade: quantidade
    });

    this.movimentacoes.unshift({
      data: new Date().toLocaleString("pt-BR"),
      tipo: "Entrada",
      produto: nome,
      quantidade: quantidade,
      detalhe: "Cadastro do produto",
      estoqueAtual: quantidade
    });

    this.proximoId++;
  }

  atualizarEstoque(id, preco, quantidadeEntrada) {
    if (id === "" || preco === "" || quantidadeEntrada === "") {
      throw new Error("Preencha todos os campos da atualizacao!");
    }

    preco = Number(preco);
    quantidadeEntrada = Number(quantidadeEntrada);

    if (preco < 0) {
      throw new Error("Preco invalido!");
    }

    if (quantidadeEntrada <= 0) {
      throw new Error("A quantidade deve ser maior que zero!");
    }

    let produto = null;

    for (let i = 0; i < this.produtos.length; i++) {
      if (this.produtos[i].id === Number(id)) {
        produto = this.produtos[i];
      }
    }

    if (produto === null) {
      throw new Error("Produto nao encontrado!");
    }

    produto.preco = preco;
    produto.quantidade = produto.quantidade + quantidadeEntrada;

    this.movimentacoes.unshift({
      data: new Date().toLocaleString("pt-BR"),
      tipo: "Entrada",
      produto: produto.nome,
      quantidade: quantidadeEntrada,
      detalhe: "Reposicao de estoque",
      estoqueAtual: produto.quantidade
    });
  }

  registrarVenda(id, quantidadeVenda) {
    if (id === "" || quantidadeVenda === "") {
      throw new Error("Preencha os dados da venda!");
    }

    quantidadeVenda = Number(quantidadeVenda);

    if (quantidadeVenda <= 0) {
      throw new Error("A quantidade vendida deve ser maior que zero!");
    }

    let produto = null;

    for (let i = 0; i < this.produtos.length; i++) {
      if (this.produtos[i].id === Number(id)) {
        produto = this.produtos[i];
      }
    }

    if (produto === null) {
      throw new Error("Produto nao encontrado!");
    }

    if (quantidadeVenda > produto.quantidade) {
      throw new Error("Estoque insuficiente!");
    }

    produto.quantidade = produto.quantidade - quantidadeVenda;

    let totalVenda = produto.preco * quantidadeVenda;

    this.movimentacoes.unshift({
      data: new Date().toLocaleString("pt-BR"),
      tipo: "Saida",
      produto: produto.nome,
      quantidade: quantidadeVenda,
      detalhe: "Venda de R$ " + totalVenda.toFixed(2),
      estoqueAtual: produto.quantidade
    });

    return totalVenda;
  }
}

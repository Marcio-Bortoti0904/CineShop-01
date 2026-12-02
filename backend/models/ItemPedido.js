class ItemPedido {
  constructor({ produtoId, quantidade, precoUnitario }) {
    this.produtoId = Number(produtoId)
    this.quantidade = Number(quantidade)
    this.precoUnitario = Number(precoUnitario)
  }
  get subtotal() { return Math.round(this.quantidade * this.precoUnitario * 100) / 100 }
  valido() {
    return Number.isInteger(this.produtoId) && this.produtoId > 0 &&
      Number.isInteger(this.quantidade) && this.quantidade > 0 &&
      Number.isFinite(this.precoUnitario) && this.precoUnitario >= 0
  }
}
module.exports = ItemPedido
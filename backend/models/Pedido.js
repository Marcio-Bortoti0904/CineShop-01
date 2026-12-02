class Pedido {
  constructor(dados) {
    this.id = dados.id
    this.data = dados.data
    this.loja = dados.loja
    this.status = dados.status || 'PENDENTE'
    this.total = Number(dados.total || 0)
  }
  toJSON() { return { ...this } }
}
module.exports = Pedido

class Produto {
  constructor(dados) {
    this.id = dados.id
    this.titulo = dados.nome
    this.nome = dados.nome
    this.descricao = dados.descricao || ''
    this.imagem = dados.imagem || null

    this.preco = dados.preco == null
      ? null
      : Number(dados.preco)

    this.desconto = Number(dados.desconto || 0)
    this.estoque = Number(dados.estoque || 0)

    this.categorias = dados.categorias
      ? String(dados.categorias).split('||').filter(Boolean)
      : []

    this.categoria = this.categorias[0] || null
    this.vendedorId = dados.vendedor_id
    this.nomeLoja = dados.nome_loja || null
    this.nomeVendedor = dados.nome_vendedor || null
  }

  get precoFinal() {
    if (this.preco === null) return null

    return Math.round(
      this.preco * (1 - this.desconto / 100) * 100
    ) / 100
  }

  disponivel() {
    return this.estoque > 0
  }

  toJSON() {
    return {
      ...this,
      precoFinal: this.precoFinal,
      disponivel: this.disponivel()
    }
  }
}

module.exports = Produto
class Conteudo {
  constructor(dados) {
    this.id = dados.id

    this.nome = dados.titulo
    this.titulo = dados.titulo

    this.logo = dados.logo || null
    this.imagem = dados.imagem || null

    this.ano = dados.ano_lancamento ?? null
    this.ano_lancamento = dados.ano_lancamento ?? null

    this.lancamento =
      dados.lancamento_texto ||
      (dados.ano_lancamento == null
        ? null
        : String(dados.ano_lancamento))

    this.sinopse = dados.sinopse || ''
    this.classificacao = dados.classificacao || null

    this.tipo = String(dados.tipo || '').toLowerCase()

    const categorias = dados.categorias

    this.genero = Array.isArray(categorias)
      ? categorias
      : typeof categorias === 'string'
        ? categorias.split('||').filter(Boolean)
        : []

    this.generos = this.genero
    this.diretor = dados.diretor || null

    this.archiveId = dados.archive_id || null
    this.archive_id = dados.archive_id || null

    this.duracao = dados.duracao == null
      ? dados.duracao_texto || null
      : Number(dados.duracao)

    this.duracaoMinutos = dados.duracao == null
      ? null
      : Number(dados.duracao)

    this.duracaoTexto = dados.duracao_texto || null

    this.qualidadeVideo = dados.qualidade_video || null

    this.quantidadeTemporadas =
      dados.quantidade_temporadas == null
        ? null
        : Number(dados.quantidade_temporadas)
  }

  ehSerie() {
    return this.tipo === 'serie'
  }

  toJSON() {
    return { ...this }
  }
}

module.exports = Conteudo
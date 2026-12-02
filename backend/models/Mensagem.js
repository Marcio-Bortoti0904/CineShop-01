class Mensagem {
  constructor(dados) {
    this.id = dados.id
    this.de = dados.de ?? dados.remetente_id
    this.texto = dados.texto ?? dados.conteudo
    this.data = dados.data ?? dados.enviada_em ?? dados.data_hora

    // A mesma classe também representa a linha de uma conversa.
    if (dados.nome !== undefined) this.nome = dados.nome
    if (dados.chatId !== undefined) this.chatId = dados.chatId
    if (dados.ultima !== undefined) this.ultima = dados.ultima
  }
  toJSON() { return { ...this } }
}
module.exports = Mensagem

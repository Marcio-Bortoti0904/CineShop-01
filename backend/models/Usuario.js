class Usuario {
  constructor(dados) {
    this.id = dados.id
    this.nome = dados.nome
    this.email = dados.email
    this.senha = dados.senha
    this.tipo = dados.tipo
    this.foto = dados.foto_perfil ?? dados.foto ?? null
  }

  get perfil() {
    return this.tipo === 'VENDEDOR' ? 'seller' : 'user'
  }

  toJSON() {
    return { id: this.id, nome: this.nome, email: this.email, tipo: this.tipo, foto: this.foto, role: this.perfil }
  }
}
module.exports = Usuario
class Pessoa {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  imc() {
    // calula o indice de massa corporea

    let imc = this.peso / (this.altura * this.altura);
    return imc;
  }
}
module.exports = Pessoa;

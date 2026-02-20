let amigo = { // criando um objeto
    nome: 'José', // propriedade nome
    sexo: 'M', // propriedade sexo
    peso: 85.4, // propriedade peso
    engordar(p) { // método engordar
        console.log('Engordou'); 
        this.peso += p // this se refere ao próprio objeto amigo
    }
}
amigo.engordar(2) // está chamando o método engordar do objeto amigo
console.log(`${amigo.nome} pesa ${amigo.peso} Kg.`) 

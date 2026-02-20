function contar() {
    let inicio = document.getElementById('inicio')
    let fim = document.getElementById('fim')
    let passo = document.getElementById('passo')
    let resultado = document.getElementById('resultado')

    if (inicio.value.length == 0 || fim.value.length == 0 || passo.value.length == 0){
        alert('[ERRO] Faltam dados!')
    } else {
        resultado.innerHTML = 'Contando: <br>'
        let i = Number(inicio.value)
        let f = Number(fim.value)
        let p = Number(passo.value)
        if (p <= 0){
            alert('Passo inválido! Considerando PASSO 1')
            p = 1
        }
        if (i < f) { // contagem crescente
            for (let c = i; c <= f; c += p){
                resultado.innerHTML += `\u{1F449} ${c}`
            }
        } else { // contagem regressiva
            for (let c = i; c >= f; c -= p) {
                resultado.innerHTML += `\u{1F449} ${c}`
            }
        }
        }
        resultado.innerHTML +=  `\u{1F3C1}`
    }
    

/* Minha forma de fazer o exercício:

function contar() {
var inicio = Number(document.getElementById('inicio').value)
var fim = Number(document.getElementById('fim').value)
var passo = Number(document.getElementById('passo').value)

if (inicio < fim) {
    for (var contar = inicio; contar <= fim; contar += passo) {
        document.getElementById('resultado').innerHTML += `\u{1F449} ${contar}`
        if (passo <= 0) {
            alert('Passo inválido! Considerando PASSO 1')
            passo = 1
        }
    }
} else if (inicio > fim) {
    for (var contar = inicio; contar >= fim; contar -= passo) {
        document.getElementById('resultado').innerHTML += `\u{1F449} ${contar}`
    if (passo <= 0) {
            alert('Passo inválido! Considerando PASSO 1')
            passo = 1
        }
    }
} else {
    alert('[ERRO] Os valores de início e fim não podem ser iguais.')
}
}
*/

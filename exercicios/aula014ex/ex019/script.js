function gerarTabuada() {
    let num = document.getElementById('valor')
    let n = Number(num.value)
    let tab = document.getElementById('tabuada')
    
    if (num.value.length == "") {
        alert('Por favor, digite um número!')
    } else {
        tab.innerHTML = ''
        for (let c = 0; c <= 10; c++) {
            let tabuada = n * c
            tab.innerHTML += `<option>${n} x ${c} = ${tabuada}</option>`
        }
    }    
}

/* Outra forma de fazer a tabuada usando o createElement e appendChild
function gerarTabuada() {
    let num = document.getElementById('valor')
    let tab = document.getElementById('tabuada')
    if (num.value.length == "0") {
        alert('Por favor, digite um número!')
    } else {
        let n = Number(num.value)
        let c = 1
        tab.innerHTML = ''
        while (c <= 10) {
            let item = document.createElement('option')
            item.text = `${n} x ${c} = ${n * c}`
            item.value = `tab${c}`
            tab.appendChild(item)
            c++
    }
    }
}
*/
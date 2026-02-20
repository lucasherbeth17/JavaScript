let numeros = [];

function adicionar() {
    let num = document.getElementById('num');
    let lis = document.getElementById('lis');
    let res = document.getElementById('res');
    let n = Number(num.value);

    if (num.value.length === 0) {
        alert('Por favor, digite um número!');
        return
    }
    
    if (n < 1 || n > 100) {
        alert('Número inválido! Digite um número entre 1 e 100.');
        return
    }

    if (numeros.includes(n)) {
        alert('Número já adicionado! Digite um número diferente.');
        return
    }

    numeros.push(n);
    let item = document.createElement('option');
    item.text = `Número ${n} adicionado.`;
    lis.appendChild(item);
    num.value = '';
    num.focus();
    res.innerHTML = '';
}

function finalizar() {
    let res = document.getElementById('res');

    if (numeros.length === 0) {
        alert('Adicione números antes de finalizar!');
        return
    }
    let total = numeros.length;
    let maior = numeros[0];
    let menor = numeros[0];
    
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i];
        }
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }

    let soma = 0;
    for (let i = 0; i < numeros.length; i++) {
        soma = soma + numeros[i];
    }

    let media = soma / total;

    res.innerHTML = '';
    res.innerHTML += `<p>Ao todo, temos ${total} números cadastrados.</p>`;
    res.innerHTML += `<p>O maior valor informado foi ${maior}.</p>`;
    res.innerHTML += `<p>O menor valor informado foi ${menor}.</p>`;
    res.innerHTML += `<p>A soma dos valores é ${soma}.</p>`;
    res.innerHTML += `<p>A média dos valores é ${media.toFixed(2)}.</p>`;
}
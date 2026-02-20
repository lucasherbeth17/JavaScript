function verificar() {
var data = new Date()
var ano = data.getFullYear()
var fano = document.getElementById('txtano')
var res = document.getElementById('res')
if (fano.value.length == 0 || Number(fano.value) > ano) {
    window.alert('[ERRO] Verifique os dados e tente novamente!')
} else {
    var fsex = document.getElementsByName('radsex')
    var idade = ano - Number(fano.value)
    var gênero = ''
    var img = document.createElement('img')
    img.setAttribute('id', 'foto')
    if (fsex[0].checked) {
        gênero = 'Homem'
        if (idade >=0 && idade < 10) {
           img.setAttribute('src', 'criançahomem.png')  //Criança
        } else if (idade < 21) {
            img.setAttribute('src', 'jovemhomem.png') //Jovem
        } else if (idade < 50) {
            img.setAttribute('src', 'adultohomem.png') //Adulto
        } else {
            img.setAttribute('src', 'idosohomem.png') //Idoso
        }
        } else if (fsex[1].checked) {
        gênero = 'Mulher'
         if (idade >=0 && idade < 10) {
           img.setAttribute('src', 'criançamulher.png') //Criança
        } else if (idade < 21) {
            img.setAttribute('src', 'jovemmulher.png') //Jovem
        } else if (idade < 50) {
            img.setAttribute('src', 'adultomulher.png') //Adulto
        } else {
            img.setAttribute('src', 'idosomulher.png') //Idoso
        }
    }
    res.style.textAlign = 'center'
    res.innerHTML = `Detectamos ${gênero} com ${idade} anos.`
    res.appendChild(img)
}

}
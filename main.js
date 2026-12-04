function tocaSom(idElementoaudio){
const idElementoaudio = document.querySelector(idElementoaudio);
if (elemento && elemento.localName === "audio"){
    elemento.play();
}else{
    console.log("elemento não encontrado ou seletor inválido");
}
}
const listaDeTecla = document.querySelectorAll('.tecla');
for(let contador = 0; contador<listaDeTecla.length; contador++){
    const tecla = listaDeTecla[conta];
    const efeito = tecla. classList[1];
    const idAudio = '#som_${efeito}';
    tecla.onclick = function(){
        tocaSom(idAudio);
    }
    tecla.onclick
// funcoes para mostrar e tirar o erro

// deixa a borda vermelha e escreve a mensagem no small embaixo do campo
function mostrarErro(idCampo, idErro, mensagem) {
  let campo = document.getElementById(idCampo);
  let textoErro = document.getElementById(idErro);

  campo.style.borderColor = '#e53935';
  textoErro.innerText = mensagem;
}

// volta o campo ao normal
function tirarErro(idCampo, idErro) {
  let campo = document.getElementById(idCampo);
  let textoErro = document.getElementById(idErro);

  campo.style.borderColor = '';
  textoErro.innerText = '';
}
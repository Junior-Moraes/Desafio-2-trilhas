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


// telefone
function validarTelefone() {
  let telefone = document.getElementById('telefone').value;

  // tira os parenteses, espaco e traco pra sobrar so os numeros
  telefone = telefone.replace('(', '');
  telefone = telefone.replace(')', '');
  telefone = telefone.replace('-', '');
  telefone = telefone.replaceAll(' ', '');

  // se ainda tiver alguma coisa que nao e numero, tem letra
  if (isNaN(telefone)) {
    mostrarErro('telefone', 'erro-telefone', 'O telefone não pode ter letras');
    return false;
  }

  // ddd + numero da 10 (fixo) ou 11 (celular)
  if (telefone.length < 10 || telefone.length > 11) {
    mostrarErro('telefone', 'erro-telefone', 'Insira um número de telefone válido');
    return false;
  }

  tirarErro('telefone', 'erro-telefone');
  return true;
}


// email
function validarEmail() {
  let email = document.getElementById('email').value;

  // confere se ta no formato algo@algo.algo e sem espaco
  let formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (formato.test(email) == false) {
    mostrarErro('email', 'erro-email', 'Insira um e-mail válido');
    return false;
  }

  tirarErro('email', 'erro-email');
  return true;
}
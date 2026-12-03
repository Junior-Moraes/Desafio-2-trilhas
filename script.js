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

// cpf
function validarCpf() {
  let cpf = document.getElementById('cpf').value.replace(/[.\-]/g, '');

  if (cpf.length != 11 || isNaN(cpf)) {
    mostrarErro('cpf', 'erro-cpf', 'O CPF precisa ter 11 números');
    return false;
  }

  // cpf com todos os numeros iguais nao vale (ex: 111.111.111-11)
  if (/^(\d)\1+$/.test(cpf)) {
    mostrarErro('cpf', 'erro-cpf', 'Insira um CPF válido');
    return false;
  }

  // primeiro digito
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += cpf[i] * (10 - i);
  }
  let digito1 = (soma * 10) % 11;
  if (digito1 == 10) digito1 = 0;

  // segundo digito
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += cpf[i] * (11 - i);
  }
  let digito2 = (soma * 10) % 11;
  if (digito2 == 10) digito2 = 0;

  if (digito1 != cpf[9] || digito2 != cpf[10]) {
    mostrarErro('cpf', 'erro-cpf', 'Insira um CPF válido');
    return false;
  }

  tirarErro('cpf', 'erro-cpf');
  return true;
}
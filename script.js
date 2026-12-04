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

// data de nascimento
function validarNascimento() {
  let texto = document.getElementById('data-nascimento').value;
  let partes = texto.split('/');

  if (partes.length != 3 || partes[0].length != 2 || partes[1].length != 2 || partes[2].length != 4) {
    mostrarErro('data-nascimento', 'erro-data', 'Use o formato DD/MM/AAAA');
    return false;
  }

  let dia = Number(partes[0]);
  let mes = Number(partes[1]);
  let ano = Number(partes[2]);

  // no javascript o mes comeca do 0, por isso o mes - 1
  let data = new Date(ano, mes - 1, dia);

  // parte para não usar datas que não existe
  if (data.getDate() != dia || data.getMonth() != mes - 1 || data.getFullYear() != ano) {
    mostrarErro('data-nascimento', 'erro-data', 'Essa data não existe');
    return false;
  }

  let hoje = new Date();
  if (data > hoje) {
    mostrarErro('data-nascimento', 'erro-data', 'A data não pode ser no futuro');
    return false;
  }

  tirarErro('data-nascimento', 'erro-data');
  return true;
}


// eventos

// quando sai do campo ja confere
document.getElementById('telefone').addEventListener('blur', validarTelefone);
document.getElementById('email').addEventListener('blur', validarEmail);
document.getElementById('cpf').addEventListener('blur', validarCpf);
document.getElementById('data-nascimento').addEventListener('blur', validarNascimento);

// pega o botao "Realizar inscrição" (e o ultimo botao da div .botoes)
let botaoInscricao = document.querySelector('.botoes button:last-child');

// quando clica no botao confere tudo
botaoInscricao.addEventListener('click', function () {
  let nascimentoOk = validarNascimento();
  let cpfOk = validarCpf();
  let emailOk = validarEmail();
  let telefoneOk = validarTelefone();

  if (nascimentoOk && cpfOk && emailOk && telefoneOk) {
    alert('Inscrição feita com sucesso!');
  }
});

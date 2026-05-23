const form = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");

// Dados mocados
const usuarioMockado = {
  email: "colaborador@email.com",
  senha: "123456"
};

form.addEventListener("submit", function(event) {

  event.preventDefault();

  // Pegando os valores dos inputs
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  // Verificando login
  if (email === usuarioMockado.email && senha === usuarioMockado.senha) {

    mensagem.innerText = "Login realizado com sucesso!";
    mensagem.style.color = "green";

  } else {

    mensagem.innerText = "Email ou senha inválidos!";
    mensagem.style.color = "red";

  }

});
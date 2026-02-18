const form = document.querySelector("form");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.querySelector("#nome").value;
  const email = document.querySelector("#email").value;
  const senha = document.querySelector("#senha").value;
  const confirmarSenha = document.querySelector("#confirmar_senha").value;
  const termos = document.querySelector("#termos").checked;

  if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
    alert("Preencha todos os campos obrigatórios!");
    return; // para a execução aqui
  }

  if (senha !== confirmarSenha) {
    alert("As senhas não coincidem!");
    return;
  }

  if (!termos) {
    alert("Você precisa aceitar os termos de uso!");
    return;
  }

  alert("Formulário enviado com sucesso!");
});

const toggleSenha = document.querySelector("#toggle-senha")
const toggleConfirmar = document.querySelector("#toggle-confirmar")

toggleSenha.addEventListener("click", function() {
  const inputSenha = document.querySelector("#senha")
  
  if (inputSenha.type === "password") {
    inputSenha.type = "text"
    toggleSenha.textContent = "🙈"
  } else {
    inputSenha.type = "password"
    toggleSenha.textContent = "👁️"
  }
})

toggleConfirmar.addEventListener("click", function() {
  const inputConfirmar = document.querySelector("#confirmar_senha")
  
  if (inputConfirmar.type === "password") {
    inputConfirmar.type = "text"
    toggleConfirmar.textContent = "🙈"
  } else {
    inputConfirmar.type = "password"
    toggleConfirmar.textContent = "👁️"
  }
})
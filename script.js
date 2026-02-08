'use strict';

// Seleção dos elementos
const formulario = document.querySelector("form");
const nome = formulario.querySelector("#nome");
const email = formulario.querySelector("#email");
const senha = formulario.querySelector("#senha");
const mensagemSucesso = formulario.querySelector("#sucesso");
const botaoCriar = formulario.querySelector("#criar");
const erroNome = formulario.querySelector("#erro-nome");
const erroEmail = formulario.querySelector("#erro-email");
const erroSenha = formulario.querySelector("#erro-senha");

/* Parâmetros:
input: elemento de formulário
containerErro: elemento onde a mensagem de erro será exibida
mensagem: texto da mensagem de erro */
function mostrarErro(input, containerErro, mensagem){
    containerErro.textContent = mensagem;
    input.closest(".campo").classList.add("erro-ativo");
}

/* Parâmetros:
input: elemento de formulário
containerErro: elemento onde a mensagem de erro será exibida */
function limparErro(input, containerErro){
    containerErro.textContent = "";
    input.closest(".campo").classList.remove("erro-ativo");
}

// Funções de Validação
function validarNome() {
    // Se não houver um valor digitado no campo nome...
    if(nome.validity.valueMissing){
        mostrarErro(nome, erroNome, "Por favor, informe seu nome completo.");

        // então, defina uma mensagem de validação personalizada
        nome.setCustomValidity("Por favor, informe seu nome completo.");
    } else {
        limparErro(nome, erroNome);

        // senão, defina vazio para a função de validação personalizada
        nome.setCustomValidity("");
    }
}

function validarEmail() {
    if(email.validity.valueMissing){
        mostrarErro(email, erroEmail, "Por favor, informe seu e-mail de contato.")
        email.setCustomValidity("Por favor, informe seu e-mail de contato.");
    } else if(email.validity.typeMismatch){
        mostrarErro(email, erroEmail, "Verifique se o e-mail está correto contendo @ e domínio.")
        email.setCustomValidity("Verifique se o e-mail está correto contendo @ e domínio.");
    } else {
        limparErro(email, erroEmail);
        email.setCustomValidity("");
    }
}

function validarSenha() {
    if(senha.validity.valueMissing){
        mostrarErro(senha, erroSenha, "Por favor, crie uma senha para seu cadastro.")
        senha.setCustomValidity("Por favor, crie uma senha para seu cadastro.");
    } else if(senha.validity.tooShort){
        mostrarErro(senha, erroSenha, "Atenção: a senha deve ter pelo menos 6 caracteres")
        senha.setCustomValidity("Atenção: a senha deve ter pelo menos 6 caracteres");
    } else {
        limparErro(senha, erroSenha);
        senha.setCustomValidity("");
    }
}

// Eventos para cada campo em que, quando o usuário sair do campo,
// ou seja, clica fora num lugar vazio, navega para outro campo usando TAB etc.
nome.addEventListener("blur", validarNome);
email.addEventListener("blur", validarEmail);
senha.addEventListener("blur", validarSenha);


// Envio do formulário (simulação)
formulario.addEventListener("submit", function(event){
    // Reexecutamos as funções de validação no momento do envio do formulário
    validarNome();
    validarEmail();
    validarSenha();

    // Previnir/Evitar o envio/redirecionamento do formulário
    event.preventDefault();

    // Se o formulário após as validações for inválido e mostrar as mensagens de erro
    if(!formulario.checkValidity()){
        // formulario.reportValidity();

        // Focar somente no primeiro campo inválido
        const primeiroCampoInvalido = formulario.querySelector(":invalid");
        if(primeiroCampoInvalido){
            primeiroCampoInvalido.focus();
        }

        return;
    }

    // Removendo o hidden do elemento (portanto, tornando-o visível)
    mensagemSucesso.hidden = false;

    // Adicionando o disabled ao botão
    botaoCriar.disabled = true;

    formulario.reset();
});

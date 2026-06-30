const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    if(nome === "" || email === "" || mensagem === ""){

        alert("Preencha todos os campos.");

        return;

    }

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regex.test(email)){

        alert("Digite um e-mail válido.");

        return;

    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});
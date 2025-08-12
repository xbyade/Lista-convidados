// 1 Criar o array de convidados usando LocalStorage
// 2 Função para capitalizar o nome
// 3 Função para atualizar a lista na tela
// 4 Evento para adicionar um convidado
// 4 Pega o valor do input com document.querySelector("#name").value.
// Verifica se o campo está vazio.
// Capitaliza o nome para manter o padrão.
// Evita nomes repetidos usando includes().
// Adiciona ao array com push(), atualiza a lista e salva no LocalStorage.
// Limpa o campo e coloca o foco de volta.
// 5 Evento para limpar a lista
// 5 Esvazia o array.
// Remove os dados do LocalStorage.
// Limpa a interface (lista e mensagens).
// Reseta o campo de input
// 6  Atualizar lista ao carregar a página
// 6  Pontos Importantes
// document.querySelector("#id") → pega um elemento HTML pelo seu ID.
// document.createElement("li") → cria um elemento HTML.
// appendChild() → adiciona um elemento dentro de outro.
// array.includes() → verifica se o valor já existe no array.
// localStorage → armazena dados no navegador de forma persistente.

let convidados = JSON.parse(localStorage.getItem("convidados")) || [];

function nomeMaisculo(nome){
    return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
    // para garantir que a primeira letra fique maiuscula
}

function atualizarLista(){
    let lista = document.querySelector("#list");
    lista.innerHTML = "";
    convidados.forEach(nome => {
        let item = document.createElement("li");
        item.textContent = nome;
        lista.appendChild(item);
    });
// Pega o elemento <ul> com id="list"
// Limpa o conteúdo
// Cria um li para cada nome e adiciona na lista
}

document.querySelector("#add").addEventListener("click" ,function(){
    let nome = document.querySelector("#name").value.trim();
    let mensagem = document.querySelector("#msg");

    if(nome === ""){
        mensagem.innerHTML = "<strong> CAMPO NOME NÃO PODE ESTAR VAZIO </strong>";
        mensagem.style.color = "red";
        return;
    }

    nome = nomeMaisculo(nome);

    if(convidados.includes(nome)){
        mensagem.innerHTML = `<strong>NOME ${nome}, JA ESTA NA LISTA</strong>`;
        mensagem.style.color = "red";
    }else{
        convidados.push(nome);
        mensagem.innerHTML = "";
        atualizarLista();
        localStorage.setItem("convidados", JSON.stringify(convidados));
    }
    document.querySelector("#name").value = "";
    document.querySelector("#name").focus();
// Pega o valor do input com document.querySelector("#name").value.
// Verifica se o campo está vazio.
// Capitaliza o nome para manter o padrão.
// Evita nomes repetidos usando includes().
// Adiciona ao array com push(), atualiza a lista e salva no LocalStorage.
// Limpa o campo e coloca o foco de volta.
});

document.querySelector("#limpar").addEventListener("click",function(){
    convidados = [];
    localStorage.removeItem("convidados");
    document.querySelector("#list").innerHTML = "";
    document.querySelector("#msg").innerHTML = "";
    document.querySelector("#name").value = "";
    document.querySelector("#name").focus();

// Esvazia o array.
// Remove os dados do LocalStorage.
// Limpa a interface (lista e mensagens).
// Reseta o campo de input.
});

window.onload = function(){
    atualizarLista();
}

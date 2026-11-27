
// Localizando os elementos do HTML
const campoTarefa = document.getElementById("tarefa");
const botaoAdicionar = document.getElementById("adicionar");
const listaTarefas = document.getElementById("lista-tarefas");

// Add uma tarefa
function adicionarTarefa() {
    const textoTarefa = campoTarefa.value;

    if(textoTarefa ===""){
        alert("Digite uma tarefa!")
    } else {

        // Criando nova tarefa

        const novaTarefa = document.createElement("li");

        //Criando texto tarefa
        const texto = document.createElement("span");
        texto.textContent = textoTarefa;
        texto.classList.add("texto-tarefa");

        // Botão de concluir 
        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent ="✓";
        botaoConcluir.classList.add("btn-concluir");

        //Evento concluir 

        botaoConcluir.addEventListener("click", function(event) 
        {
            event.stopPropagation();
            novaTarefa.classList.toggle("concluida");
        });

        //Marcar concluida

        botaoConcluir.addEventListener("click", function(event) {
        event.stopPropagation();
        texto.classList.toggle("concluida");
        });

        //Criando botao de remover
        const botaoRemover = document.createElement("button");

        botaoRemover.textContent ="Remover";

         // Evento para remover a tarefa
        botaoRemover.addEventListener("click", function(event) {
            event.stopPropagation();
            novaTarefa.remove();
        });

        // Adicionando o botão à tarefa
        novaTarefa.appendChild(texto);
        novaTarefa.appendChild(botaoConcluir);
        novaTarefa.appendChild(botaoRemover);

        // Adicionando a tarefa à lista
        listaTarefas.appendChild(novaTarefa);

        // Limpando o campo de digitação
        campoTarefa.value = "";
    }
}

//Click no botão

botaoAdicionar.addEventListener("click", adicionarTarefa);

// Adicionar tarefa ao pressionar Enter
campoTarefa.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});
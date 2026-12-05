const janela = document.querySelector("#janela-tarefa");
const formulario = document.querySelector("#form-tarefa");
const lista = document.querySelector("#lista-tarefas");
const filtroDepartamento = document.querySelector("#opcoes");
const filtroEstado = document.querySelector("#opcoes2");

document.querySelector("#nova-tarefa")
    .addEventListener("click", function () {
        janela.showModal();
    });

document.querySelector("#cancelar")
    .addEventListener("click", function () {
        janela.close();
    });
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

tarefas.forEach(function (tarefa) {
    if (tarefa.estado === "Feito") {
        tarefa.estado = "Concluído";
    }
});

tarefas.forEach(function (tarefa) {
    const existe = Array.from(filtroDepartamento.options).some(function (opcao) {
        return opcao.value === tarefa.departamento;
    });

    if (!existe) {
        filtroDepartamento.add(
            new Option(tarefa.departamento, tarefa.departamento)
        );
    }
});

function guardarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const tarefa = {
        titulo: document.querySelector("#titulo").value,
        departamento: document.querySelector("#departamento-tarefa").value,
        responsavel: document.querySelector("#responsavel").value,
        prazo: document.querySelector("#prazo").value,
        estado: document.querySelector("#estado-tarefa").value
    };

    tarefas.push(tarefa);

    guardarTarefas();

    filtroDepartamento.value = "todos";
    filtroEstado.value = "todos";

    mostrarTarefas();

    formulario.reset();
    janela.close();
});

function filtrarTarefas() {

    return tarefas.filter(function (tarefa) {

        return (filtroDepartamento.value === "todos" ||
            tarefa.departamento === filtroDepartamento.value)
            &&
            (filtroEstado.value === "todos" ||
                tarefa.estado === filtroEstado.value);
    });
}

function mostrarTarefas() {

    lista.innerHTML = "";

    const tarefasFiltradas = filtrarTarefas();

    tarefasFiltradas.forEach(function (tarefa) {

        const linha = lista.insertRow();

        const celulaTarefa = linha.insertCell();
        const titulo = document.createElement("strong");
        const departamento = document.createElement("small");

        titulo.textContent = tarefa.titulo;
        departamento.textContent = tarefa.departamento;

        celulaTarefa.append(
            titulo,
            document.createElement("br"),
            departamento
        );

        linha.insertCell().textContent = tarefa.responsavel;
        linha.insertCell().textContent = tarefa.prazo;

        const celulaEstado = linha.insertCell();
        const select = document.createElement("select");

        ["A fazer", "Em curso", "Concluído"].forEach(function (estado) {
            select.add(new Option(estado, estado));
        });

        select.value = tarefa.estado;

        select.addEventListener("change", function () {
            tarefa.estado = select.value;

            guardarTarefas();
            mostrarTarefas();
        });

        celulaEstado.appendChild(select);

        const botaoEliminar = document.createElement("button");

        botaoEliminar.type = "button";
        botaoEliminar.className = "eliminar-tarefa";
        botaoEliminar.innerHTML = '<i class="fa-solid fa-trash"></i>';
        botaoEliminar.setAttribute("aria-label", "Eliminar tarefa");

        botaoEliminar.addEventListener("click", function () {
            eliminarTarefa(tarefa);
        });
        celulaEstado.appendChild(botaoEliminar);
    });

    if (tarefasFiltradas.length === 0) {

        const celula = lista.insertRow().insertCell();

        celula.colSpan = 4;
        celula.className = "sem-tarefas";
        celula.textContent = "Nenhuma tarefa encontrada.";
    }

    atualizarContadores();
}

function atualizarContadores() {

    document.querySelector("#total-tarefas").textContent =
        tarefas.length;

    document.querySelector("#total-concluidas").textContent =
        tarefas.filter(tarefa => tarefa.estado === "Concluído").length;

    document.querySelector("#total-em-curso").textContent =
        tarefas.filter(tarefa => tarefa.estado === "Em curso").length;

    document.querySelector("#total-a-fazer").textContent =
        tarefas.filter(tarefa => tarefa.estado === "A fazer").length;
}

function eliminarTarefa(tarefa) {

    if (confirm("Tens a certeza que pretendes eliminar esta tarefa?")) {

        const indice = tarefas.indexOf(tarefa);

        if (indice !== -1) {
            tarefas.splice(indice, 1);

            guardarTarefas();
            mostrarTarefas();
        }
    }
}

filtroDepartamento.addEventListener("change", mostrarTarefas);
filtroEstado.addEventListener("change", mostrarTarefas);

guardarTarefas();
mostrarTarefas();
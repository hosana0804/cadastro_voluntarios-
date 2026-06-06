const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");

async function carregarVoluntarios() {
    const resposta = await fetch("/voluntarios");
    const voluntarios = await resposta.json();

    lista.innerHTML = "";

    voluntarios.forEach(v => {
        const item = document.createElement("li");

        item.textContent =
            `${v.nome} - ${v.telefone} - ${v.email} - ${v.area}`;

        lista.appendChild(item);
    });
}

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const voluntario = {
        nome: document.getElementById("nome").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        area: document.getElementById("area").value
    };

    await fetch("/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(voluntario)
    });

    formulario.reset();

    carregarVoluntarios();
});

carregarVoluntarios();
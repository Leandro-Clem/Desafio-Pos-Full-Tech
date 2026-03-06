const form = document.getElementById("meuFormulario");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Captura os valores e filtra nomes vazios
    const names = [
        document.getElementById("nome1").value,
        document.getElementById("nome2").value,
        document.getElementById("nome3").value,
        document.getElementById("nome4").value,
        document.getElementById("nome5").value,
    ].filter(n => n.trim() !== "");

    const message = document.getElementById("historia").value;

    try {
        const response = await fetch("https://fsdt-contact.onrender.com/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ names, message }),
        });

        if (!response.ok) {
            throw new Error("Erro na requisição");
        }

        alert("Formulário enviado com sucesso!");
        form.reset();

    } catch (error) {
        alert("Ocorreu um erro ao enviar o formulário. Tente novamente.");
        console.error("Erro detectado:", error);
    }
});
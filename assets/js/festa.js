let NomeDosConvidados = ["Fane", "Lohse", "Sebille", "Ifan", "Lydia"]

const participar = document.querySelector(".participar")
const btnEntrada = document.querySelector(".btnEntrada")
const listadeConvidados = document.querySelector(".listadeConvidados")

btnEntrada.addEventListener ("click", () => {

    const nomeDigitado = participar.value
    const nomeLimpo = nomeDigitado.trim()

    // 1. Validação de Vazio
    if (nomeLimpo === "") {
        alert("Por favor, Digite seu Nome!")
        return
    } 

    // 2. Validação de Duplicados com alertas customizados
   if (NomeDosConvidados.includes(nomeLimpo)) {
    if (nomeLimpo === "Zellyn") {
        alert("O VIP 'Zellyn' ja esta na festa!")
    } else {
        alert("Esse Convidado já está na Lista!");
    }
    participar.value = "";
    return; // Para aqui e não deixa duplicar
}

 // 3. Checagem de status (VIP ou Comum) para dar as Boas-Vindas corretas
if (nomeLimpo === "Zellyn") {
    alert("Esse é VIP, Entra direto!");
} else {
    alert("Seja Bem Vindo!"); // Mensagem comum para Fane, Lohse, etc.
}

// 4. Ação Final: Criação na tela e salvamento no Array
    const ulConvidados = document.createElement ("li")
    ulConvidados.textContent = nomeLimpo
    listadeConvidados.appendChild(ulConvidados)

    NomeDosConvidados.push(nomeLimpo)

    participar.value = ""
})
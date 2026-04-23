const form = document.getElementById("formFinanceiro")

form.addEventListener("submit", async function(e){

e.preventDefault()

const nome = document.getElementById("nome").value
const salario = Number(document.getElementById("salario").value)
const gastosFixos = Number(document.getElementById("gastosFixos").value)
const valorObjetivo = Number(document.getElementById("valorObjetivo").value)

try{

const resposta = await fetch("http://localhost:3000/assistente",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
nome,
salario,
gastosFixos,
valorObjetivo
})

})

const resultado = await resposta.json()

// montar objeto completo
const dados = {

nome: nome,
salario: salario,
gastos: gastosFixos,
sobra: resultado.sobra,
meses: resultado.meses,
recomendacao: resultado.recomendacao

}

// salvar no navegador
localStorage.setItem("cashbotDados", JSON.stringify(dados))

// ir para resultado
window.location.href = "resultado.html"

}catch(erro){

console.error("Erro:",erro)
alert("Erro ao conectar com o servidor")

}

})
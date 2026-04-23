const dados = JSON.parse(localStorage.getItem("cashbotDados"))

if(!dados){

document.getElementById("recomendacao").innerText = "Nenhum dado encontrado"

}else{

document.getElementById("recomendacao").innerText = dados.recomendacao

const ctx = document.getElementById("grafico").getContext("2d")

new Chart(ctx,{
type:"pie",
data:{
labels:["Gastos","Economia"],
datasets:[{
data:[dados.gastos, dados.sobra]
}]
}
})

}
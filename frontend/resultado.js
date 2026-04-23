const dados = JSON.parse(localStorage.getItem("cashbotDados"))

if(!dados){

document.getElementById("resumo").innerHTML = "Nenhum dado encontrado"
throw new Error("Sem dados")

}

document.getElementById("resumo").innerHTML = `

<div class="card">
Salário: R$ ${dados.salario}<br>
Gastos totais: R$ ${dados.gastos}<br>
Sobra mensal: R$ ${dados.sobra}<br>
Tempo para meta: ${dados.meses} meses
</div>

`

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

function irDashboard(){

window.location.href = "dashboard.html"

}
const express = require("express")
const router = express.Router()

router.post("/analise",(req,res)=>{

const {salario,gastosFixos,valorObjetivo} = req.body

const gastosVariaveis = salario * 0.2
const gastos = gastosFixos + gastosVariaveis
const sobra = salario - gastos

let meses = 0

if(sobra > 0){
meses = Math.ceil(valorObjetivo / sobra)
}

let recomendacao = ""

if(sobra <= 0){
recomendacao = "Seus gastos estão maiores que sua renda."
}
else if(sobra < salario * 0.2){
recomendacao = "Você está economizando pouco."
}
else{
recomendacao = "Seu planejamento financeiro está saudável."
}

res.json({
salario,
gastosFixos,
gastosVariaveis,
gastos,
sobra,
meses,
recomendacao
})

})

module.exports = router
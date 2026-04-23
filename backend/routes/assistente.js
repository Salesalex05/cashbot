const express = require("express")
const router = express.Router()

router.post("/", (req, res) => {

const { salario, gastosFixos, valorObjetivo } = req.body

const sobra = salario - gastosFixos

let meses = 0

if (sobra > 0 && valorObjetivo) {
meses = Math.ceil(valorObjetivo / sobra)
}

let recomendacao = ""

if (sobra <= 0) {

recomendacao = "Seus gastos estão maiores que sua renda. Revise despesas."

}
else if (sobra < salario * 0.2) {

recomendacao = "Tente economizar pelo menos 20% da sua renda."

}
else {

recomendacao = "Boa organização financeira! Continue assim."

}

res.json({

salario,
gastosFixos,
sobra,
meses,
recomendacao

})

})

module.exports = router
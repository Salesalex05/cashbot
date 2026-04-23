function analisarFinanceiro(salario,gastos,meta){

let economia = salario - gastos
let mesesMeta = Math.ceil(meta / economia)

let conselho = ""

if(gastos > salario * 0.7){

conselho = "Seus gastos estão muito altos. Tente reduzir despesas variáveis."

}else if(economia > salario * 0.3){

conselho = "Ótima taxa de economia. Continue assim."

}else{

conselho = "Você pode melhorar sua taxa de economia cortando pequenos gastos."

}

return {

economia,
mesesMeta,
conselho

}

}

module.exports = analisarFinanceiro
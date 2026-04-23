function perguntar(){

let pergunta = document.getElementById("pergunta").value

let resposta = ""

if(pergunta.includes("economizar")){

resposta = "Uma boa estratégia é usar a regra 50/30/20."

}

else if(pergunta.includes("investir")){

resposta = "Comece com renda fixa e depois diversifique."

}

else{

resposta = "Estou aprendendo. Reformule sua pergunta."

}

document.getElementById("resposta").innerText = resposta

}
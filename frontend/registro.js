const form = document.getElementById("registroForm")

form.addEventListener("submit", async (e)=>{

e.preventDefault()

const usuario={

nome:document.getElementById("nome").value,
email:document.getElementById("email").value,
senha:document.getElementById("senha").value

}

try{

const resposta = await fetch("/usuarios/registro",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(usuario)

})

const dados = await resposta.json()

if(resposta.ok){

alert("Conta criada com sucesso!")

window.location.href="index.html"

}else{

alert(dados.erro)

}

}catch(err){

alert("Erro servidor")

}

})
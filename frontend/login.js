const form = document.getElementById("loginForm")
const mensagem = document.getElementById("mensagem")

form.addEventListener("submit", async (e)=>{

e.preventDefault()

const email = document.getElementById("email").value
const senha = document.getElementById("senha").value

console.log("Tentando login:", email)

if(!email || !senha){

mensagem.innerText = "Preencha todos os campos."
return

}

try{

const resposta = await fetch("http://localhost:3000/usuarios/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({email,senha})

})

const dados = await resposta.json()

console.log("Resposta servidor:", dados)

if(resposta.ok){

mensagem.innerText = "Login realizado!"

localStorage.setItem("usuario", JSON.stringify(dados.usuario))

setTimeout(()=>{

window.location.href = "formulario.html"

},1000)

}else{

mensagem.innerHTML = `
Login não encontrado.<br>
<a href="registro.html">Criar conta</a>
`

}

}catch(erro){

console.log(erro)
mensagem.innerText = "Erro ao conectar com servidor"

}

})

const express = require("express")
const router = express.Router()
const db = require("../database")

// REGISTRO
router.post("/registro",(req,res)=>{

const {nome,email,senha} = req.body

if(!nome || !email || !senha){
return res.status(400).json({erro:"Preencha todos os campos"})
}

db.query(
"INSERT INTO usuarios (nome,email,senha) VALUES (?,?,?)",
[nome,email,senha],
(err,result)=>{

if(err){
console.log(err)
return res.status(400).json({erro:"Email já cadastrado"})
}

res.json({mensagem:"Usuário criado com sucesso"})

})

})


// LOGIN
router.post("/login",(req,res)=>{

const {email,senha} = req.body

db.query(
"SELECT * FROM usuarios WHERE email=? AND senha=?",
[email,senha],
(err,result)=>{

if(err){
return res.status(500).json({erro:"Erro no servidor"})
}

if(result.length === 0){
return res.status(401).json({erro:"Login inválido"})
}

res.json({
mensagem:"Login OK",
usuario:result[0]
})

})

})

module.exports = router
router.post("/login",(req,res)=>{

console.log("Tentativa de login:", req.body)

const {email,senha} = req.body

db.query(
"SELECT * FROM usuarios WHERE email=? AND senha=?",
[email,senha],
(err,result)=>{

if(err){
console.log(err)
return res.status(500).json({erro:"Erro servidor"})
}

if(result.length===0){
return res.status(401).json({erro:"Login inválido"})
}

console.log("Login autorizado")

res.json({
mensagem:"Login OK",
usuario:result[0]
})

})

})
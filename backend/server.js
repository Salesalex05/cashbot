const express = require("express")
const cors = require("cors")
const path = require("path")

const app = express()

app.use(cors())
app.use(express.json())

// SERVIR FRONTEND
app.use(express.static(path.join(__dirname,"../frontend")))

app.use("/usuarios", require("./routes/usuarios"))
app.use("/financas", require("./routes/financas"))
app.use("/assistente", require("./routes/assistente"))

app.listen(3000,()=>{
console.log("Servidor rodando http://localhost:3000")
})
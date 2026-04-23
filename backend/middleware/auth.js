const jwt = require("jsonwebtoken")

function auth(req,res,next){

const token = req.headers.authorization

if(!token){

return res.status(401).json({erro:"Token não enviado"})

}

try{

const decoded = jwt.verify(token,process.env.JWT_SECRET)

req.usuarioId = decoded.id

next()

}catch(err){

res.status(401).json({erro:"Token inválido"})

}

}

module.exports = auth
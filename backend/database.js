const mysql = require("mysql2")

const db = mysql.createConnection({

host:"localhost",
user:"root",
password:"Ag08112025",
database:"cashbot"

})

db.connect((err)=>{

if(err){

console.log("Erro MySQL",err)

}else{

console.log("MySQL conectado")

}

})

module.exports = db
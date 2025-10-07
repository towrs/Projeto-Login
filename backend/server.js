const express = require("express");
const fs=require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
const port=5001;

app.use(cors());
app.use(express.json());

const SECRET_KEY="123456789";

//Local do arquivo (simula o banco de dados)
const localUsuarios = path.join(__dirname,'usuarios.json')

//Função para ler o arquivo usuarios

const consultarUsuarios = ()=>{
    const data = fs.readFileSync(localUsuarios, "utf-8")
    return JSON.parse(data)
}

//Função para gravar dados no arquivo usuarios
const salvarUsuario =(users)=>{
    fs.writeFileSync(localUsuarios,JSON.stringify(users,null,2))
}

app.listen(port,()=> {
    console.log(`Servidor rodando na port http://localhost:${port}`)
})
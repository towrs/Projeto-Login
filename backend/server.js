const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const { json } = require("stream/consumers");

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

const SECRET_KEY = "123456789";

//LOCAL DO ARQUIVO (SIMULA O BANCO DE DADOS)
const localUsuarios = path.join(__dirname,'usuarios.json')

// FUNÇÃO PARA LER O ARQUIVO USUARIOS
const consultarUsuarios = ()=>{
    const data = fs.readFileSync(localUsuarios, "utf-8")
    return JSON.parse(data)
}

//FUNÇÃO PARA GRAVAR DADOS NO ARQUIVO USUARIOS
const salvarusuarios = (users)=>{
    fs.writeFileSync(localUsuarios,JSON.stringify(users,null,2))
}

//ROTA REGISTER
app.post("/register", async(req,res)=>{
    //destruct - passando os parametros que serão utilizados na requisição
    const {email,senha}= req.body

    if(!email || !senha){ 
        return res.status(400).json({message: "email e senha inválidos"})
    }

    const users = consultarUsuarios();
    if(users.find(user=>user.email === email)){
        return res.status(400).json({mssage:"email já cadastrado"})
    }

//CRIANDO A CRIPTOGRAFIA
const hashSenha = await bcrypt.hash(senha,10);
const novoUsuario = {id:Date.now(),email, senha:hashSenha};
users.push(novoUsuario);
salvarusuarios(users);

res.status(201).json({message:"Usuário registrado com sucesso"})

})

app.listen(port,()=>{
    console.log(`Servidor rodando na porta http://localhost:${port}`)
})
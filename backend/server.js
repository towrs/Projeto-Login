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
const salvarUsuarios =(users)=>{
    fs.writeFileSync(localUsuarios,JSON.stringify(users,null,2))
}

//Rota Register

app.post("/register", async(req,res)=>{
    //destruct- passando os parametros que serão utilizados na requisição
    const {email,senha}=req.body
    if(!email || !senha){
        return res.status(400).json({message:"email e senha inválidas"})
    }

    const users =consultarUsuarios();
    if(users.find(user=>user.email === email))
        return res.status(400).json({message:"email ja cadastrado"})
})

//criando a criptografia
const hashSenha = await bcrypt.hash(senha,10);
const novoUsuario = {id:Date.now(),email, senha:hashSenha};
users.push(novoUsuario);
salvarUsuarios(users);

res.status(201).json({message:"Usuario registrado com sucesso"})

app.listen(port,()=> {
    console.log(`Servidor rodando na port http://localhost:${port}`)
})
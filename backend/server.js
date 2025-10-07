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

app.listen(port,()=> {
    console.log(`Servidor rodando na port http://localhost:${port}`)
})
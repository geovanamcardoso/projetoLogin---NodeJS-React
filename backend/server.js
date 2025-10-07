//npm install express cors bcrypt jsonwebtoken

//bctrypt - criptografia 
//cors - habilita a conexão do backend com frontend
//express - constrói o servidor 
//jsonwebtoken - autenticar os usuários, gera um código para acessar/iniciar uma sessão

//Declaração das ferramentas
const express = require("express");
const fs = require("fs"); //fire system
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

//instância
const app = express();
const port = 5001;

app.use(cors()); //habilitando cors para conectar back com front
app.use(express.json()); //definindo que todos os dados que passarem no body serão convertidos para json

//chave que vai ser usada no jwt, **explicação no site sobre jwt
const SECRET_KEY = "123456789"; //normalmente é no arquivo .env que não pode ser vazado

//Local do arquivo (simula BD)
const localUsuarios = path.join(__dirname, "usuarios.json")

//Função para ler o arquivo usuarios
const consultarUsuarios = ()=>{
    const data = fs.readFileSync(localUsuarios, "utf-8") //lê o arquivo localUsuarios no formato utf-8
    return JSON.parse(data) //Retorna já convertido para json
}

//Função para gravar dados no arquivo usuarios
const salvarUsuarios = (users)=>{
    fs.writeFileSync(localUsuarios, JSON.stringify(users,null,2)) 
}


//====== Rotas

//Rota Register
app.post("/register", async(req,res)=>{
    const {email,senha} = req.body //Desestruturando - destruct - passando os parâmetros que serão utilizados na requisição

    if(!email || !senha){
        return res.status(400).json({message:"E-mail e Senha inválidas"})
    }

    const users = consultarUsuarios();
    if(users.find(user=>user.email == email)){
        return res.status(400).json({message:"E-mail já cadastrado"})
    }

    //Criando a criptografia
    const hashSenha = await bcrypt.hash(senha, 10); //espera e guarda o bcypt criar hash na senha, 10 é o tempo para criptografar (média de tempo para criar hash)
    const novoUsuario = {id:Date.now(), email, senha:hashSenha}; //gera id aleatório, recebe email e senha (criptografada)
    users.push(novoUsuario); //Grava esse usuário no users
    salvarUsuarios(users); //Salva users com o novoUsuario cadastrado

    res.status(201).json({message:"Usuário registrado com sucesso!"})

})




app.listen(port,()=>{
    console.log(`Servidor rodando na port http://localhost/${port}`);
})





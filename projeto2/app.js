//importa o módulo express
const express = require(express);
//instância da aplicação express
const app = express();
//define a porta
const PORT = 8081;
//quando estiver rodando será exibido o texto
app.listen(PORT, ()=>{
    console.log(`Projeto 2 – Servidor de Produtos, rodando na porta ${PORT}`)
});
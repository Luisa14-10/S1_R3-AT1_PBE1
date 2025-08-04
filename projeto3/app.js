// o módulo express
const express = require(express);
//instância da aplicação express
const app = express();
//define a porta
const PORT = 8081;
//quando estiver rodando será exibido o texto
app.listen(PORT, ()=>{
    console.log(`Projeto 3 – Servidor de Pedidos, rodando na porta ${PORT}`)
});
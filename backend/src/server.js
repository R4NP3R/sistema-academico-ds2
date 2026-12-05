import "dotenv/config"
import app from "./app.js";
const PORTA = Number(process.env.PORT) || 3000;

const HOST = "0.0.0.0";

import {
  testarConexao
} from "./config/database.js"

async function iniciarServidor() {
  try {

    await testarConexao();

    console.log(
      "Conexão com o MySQL realizada com sucesso."
    );

    app.listen(PORTA, HOST, () => {
      console.log(
        `Servidor Express disponível em ` +
        `http://localhost:${PORTA}`
      )
    });

    
  } catch (err) {
    console.error(
      "Não foi possivel conectar ao MySQL:",
      err.message
    );

    process.exit(1);
  }
}

iniciarServidor();

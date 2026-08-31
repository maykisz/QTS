import mysql from 'mysql2/promise';

// As credenciais ficam em variáveis de ambiente, nunca no código-fonte.
const conexao = mysql.createPool({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? 'lista_usuarios',
    waitForConnections: true,
    connectionLimit: 10
});

export { conexao };

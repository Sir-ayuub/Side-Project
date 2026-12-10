const mysql = require('mysql2')
const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: "",
    database: 'Soomar_app',
    port: '3307'
})

module.exports = conn
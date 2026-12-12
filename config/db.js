const mysql = require('mysql2')
const conn = mysql.createConnection({
    host: 'localhost',
    root: 'user',
    password1: '',
    database: '',
    port: '3307'
})

module.exports=conn
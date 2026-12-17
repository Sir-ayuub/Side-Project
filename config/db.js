import mysql from 'mysql2'
export const conn = mysql.createConnection({
    host: 'localhost',
   user: 'root',
    password: '',
    database: 'DentalClinic',
    port: '3307'
})
export default conn

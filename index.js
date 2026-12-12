const express = require('express')
const app = express()
const conn = require('./config/db')
app.use(express.json())
const Port = 5000

app.post('/users',(req,res) => {
    const {username,email,password,role} = req.body
    sql='insert into users values(null,?,?,?,?)'
    conn.query(sql,[username,email,password,role],(err,result) => {
        if(err) 
          return res.status(500).json({
              error : err.message
        })
        if(result === 0) {
          return res.status(404).json({
          
          })
        }
    })
})


app.listen(Port,()=> {
  console.log(`Server running successfully Port ${Port}`);
})
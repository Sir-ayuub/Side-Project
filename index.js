const express = require('express')
const app = express()
const conn = require('./config/db')
app.use(express.json())
const Port = 5000

app.post('/users',(req,res) => {
    const {username,email,password,role} = req.body
    sql='insert into users values(null,?,?,?,?)'
    conn.query(sql,[username,email,password,role],(err,result) => {
      if(!username || !!email || !password || !role) 
        return 'all is require please file'
        if(err) 
          return res.status(500).json({
              error : err.message
        })
        if(result === 0) {
          return res.status(404).json({
            message: 'User not found '
          })
          
        }
        res.json({message: 'Insert Successfully'})
    })
})


app.listen(Port,()=> {
  console.log(`Server running successfully Port ${Port}`);
})
const express = require("express");
const app = express();
const Port = 3000;
app.use(express.json())

const users = [
    {id: 1, name: 'Ayub'},
    {id: 2, name: 'Mohamed'},
    {id: 3, name: 'Aisha'}
]
app.post('/users',(req,res) => {
    const userData = {
        id: users.length + 1,
        name : req.body.name
    }
    users.push(userData)
    res.status(201).json(users)
    console.log(users);
})
app.listen(Port, () => {
  console.log(`server is running https:localhost:${Port}`);
});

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
    res.status(201).json(userData)
})
app.get('/users',(req,res) => {
    res.send(users)
})
app.get('/users/:id',(req,res) => {
    const user = users.find(u=> u.id == req.params.id)
    if(!user) return res.status(404).json('User not found')
        res.json(user)
})
app.put('/users/:id',(req,res) => {
    const user = users.find(u=> u.id == req.params.id)
    if(!user) return res.status(404).json('User not found')
        user.name = req.body.name
        res.json(user)
})
app.listen(Port, () => {
  console.log(`server is running https:localhost:${Port}`);
});

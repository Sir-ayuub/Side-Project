const express = require("express");
const app = express();
const Port = 3000;
app.use(express.json())

app.get('/users', (req,res) => {
    res.send('List of Users')
})
app.post('/users',(req,res) => {
    const userData = req.body;
    console.log(userData.name);
    res.send(`Hello Welcome ${userData.name}`)
})
app.put('/users/:id',(req,res) => {
    const userId = req.params.id
    const userData = req.body
    res.send(`User ${userId} Updated with name: ${userData.name}`)
})
app.delete('/users/:id',(req,res) => {
    const userId = req.params.id
    const userData = req.body
    res.send(`User ${userId} Deleted`)
})

app.listen(Port, () => {
  console.log(`server is running https:localhost:${Port}`);
});

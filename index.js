const express = require("express");
const app = express();
const conn = require("./config/db");
app.use(express.json());
const Port = 5000;
// post Users
app.post("/users", (req, res) => {
  const { username, email, password, role } = req.body;
  if (!username || !email || !password || !role) {
    return res.status(500).json({
      message: "all fields are required",
    });
  }
  sql = "insert into users (username,email,password,Role) values(?,?,?,?)";
  conn.query(sql, [username, email, password, role], (err, result) => {
    if (err)
      return res.status(500).json({
        error: err.message,
      });
    if (result === 0) {
      return res.status(404).json({
        message: "User not found ",
      });
    }
    res.json({ message: "Insert Successfully" });
  });
});
// update Users
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { username, email, password, role } = req.body;
  sql =
    "update users set username=?, email=?, password=?, Role=? where userId = ?";
  conn.query(sql, [username, email, password, role, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "User is not found",
      });
    }
    res.json({
      message: `Updated ${username} Successfully`,
    });
  });
});
// get users
app.get('/users',(req,res) => {
  sql= `select username,email,Role from users where Role = 'user' `
  conn.query(sql,(err,resut) => {
    if(err) return res.status(500).json({error: err.message})
      res.send(resut)
  })
})

app.listen(Port, () => {
  console.log(`Server running successfully Port ${Port}`);
});

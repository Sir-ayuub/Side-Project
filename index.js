const mysql = require("mysql2");
const express = require("express");
const app = express();
const Port = 3000;
app.use(express.json());
const conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "side-project",
  port: "3307",
});
app.post("/students", (req, res) => {
  const { name, tell } = req.body;
  sql = "insert into students values(null,?,?)";
  conn.query(sql, [name, tell], (err, result) => {
    if (err) return `error ${err.message}`;
    res.status(201).json({
      message: "Inserted Successfully",
    });
  });
});
app.put("/students/:id", (req, res) => {
  const { name, tell } = req.body;
  const { id } = req.params;
  sql = "update students set name = ?, tell= ? where id = ?";
  conn.query(sql, [name, tell, id], (err, result) => {
    if (err) return `error ${err}`;
    res.json({
      message: "Updated Successfully",
    });
  });
});
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  sql = "delete from students where id= ? ";
  conn.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    
    }
        if(result.affectedRows === 0) {
            return res.json({
                message: 'students not found'
            })
        }
    res.json({
      message: "Deleted!",
    });
  });
});
app.get("/students", (req, res) => {
  sql = "select * from students order by id asc";
  conn.query(sql, (err, result) => {
    if (err) return `error ${err.message}`;
    res.json(result);
  });
});
app.listen(Port, () => {
  console.log(`server is running https:localhost:${Port}`);
});

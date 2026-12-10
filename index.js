const express = require("express");
const app = express();
const Port = 3000;
const conn = require("./config/db");
app.use(express.json());

app.post("/products", (req, res) => {
  const { name, tell, sex, address } = req.body;
  sql = "insert into people value(null,?,?,?,?)";
  conn.query(sql, [name, tell, sex, address], (err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.status(201).json({
      message: "Inserted Successfully!",
    });
  });
});
app.listen(Port, () => {
  console.log(`server is running https:localhost:${Port}`);
});

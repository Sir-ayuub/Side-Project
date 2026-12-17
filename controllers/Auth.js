import db from "../config/db.js";
import { generateToke } from "../utils/generateToke.js";

// register
export const register = (req, res) => {
  const { name, email, password, role } = req.body;
  const sql = "select id from users where email = ?";
  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: err.message
      });
    }
    if (result.length > 0) {
      return res.status(400).json({
        message: "Email already in use",
      });
    }
    // create new users
    const insertUser = `insert into users (name,email,password,role) values (?,?,?,?)`;
    db.query(insertUser, [name, email, password,role], (err, result) => {
       if (err) {
      return res.status(500).json({
        message: err.message
      });
    }
      const token = generateToke(result.insertId);
      console.log(token);
      res.status(201).json({
        message: "User registered seccessfully",
        token,
      });
    });
  });
};

// login

export const login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: err.message
      });
    }

    if (result.length === 0 || result[0].password !== password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const user = result[0];

    const token = generateToke(user.userId);

    return res.json({
      message: "Login successful",
      token
    });
  });
};
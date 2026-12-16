import conn from "../config/db.js";
export const uploadImage = (req, res) => {
  const { id } = req.params;
  if (!req.file) {
    return res.status(400).json({
      message: "Image is required!",
    });
  }
  const sql = "update users set sawiro=? where userId=?";
  conn.query(sql, [req.file.filename, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }
    res.json({
      message: "Image Upload Successfully!",
    });
  });
};
export const getAllUsers = (req, res) => {
  const sql = `select username,email,password from users where Role = 'user' `;
  conn.query(sql, (err, resut) => {
    if (err) return res.status(500).json({ error: err.message });
    res.send(resut);
  });
};
export const createUser = (req, res) => {
  const { username, email, password, role } = req.body;
  if (!username || !email || !password || !role) {
    return res.status(500).json({
      message: "all fields are required!",
    });
  }
  const sql =
    "insert into users (username,email,password,Role) values(?,?,?,?)";
  conn.query(sql, [username, email, password, role], (err, result) => {
    if (err)
      return res.status(500).json({
        error: err.message,
      });
    // if (result === 0) {
    //   return res.status(404).json({
    //     message: "",
    //   });
    // }
    if(result.affectedRows === 0) {
      res.status(500).json({
        message: 'User not found.'
      })
    }
    res.json({ message: "Insert Successfully" });
  });
};

export const updateUser = (req, res) => {
  const { id } = req.params;
  const { username, email, password, role } = req.body;
  const sql =
    "update users set username=?, email=?, password=?, Role=? where userId = ?";
  conn.query(sql, [username, email, password, role, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: `error is ${err.message}`,
      });
      
    }
     if(result.affectedRows === 0) {
      res.status(500).json({
        message: 'User not found.'
      })
    }
    res.json({
      message: `Updated ${username} Successfully!`,
    });
  });
};

export const deleteUser = (req, res) => {
  const { id } = req.params;
  const sql = "delete from users where userId = ?";
  conn.query(sql, [id], (err, result) => {
    if(err){
      res.status(404).json({
        error: err.message
      })
    }
    if(result.affectedRows === 0) {
      res.status(404).json({
        message: `This user isn't found!`
      })
    }else 
     return res.status(200).json({
      message : `Deleted ${id} User!`
     })
  });
};

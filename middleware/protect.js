import jwt from 'jsonwebtoken'
import db from '../config/db.js'

export const protect = (req,res) => {
    const token = req.headers.authorization?.split('')[1];
    if(!token) {
        return res.status(401).json({
            message: 'No token provided'
        })
    }
    const decode = jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err,decode) => {
             if (err) {
                return res.status(401).json({
                    message: 'Invalid or expired token'
                });
            }

        }
    )
    const sql = 'select id,name,email from users where id = ?'
    db.query(sql,[decode.id],(err,result) => {
        if(err) return `err ${err.message}`
        if (result.length === 0) {
                    return res.status(401).json({
                        message: 'User not found'
                    });
                }
                req.user = result[0]
    })

}
import jwt from 'jsonwebtoken'
import db from '../config/db.js'
 

export const protect = (req, res, next) => {

    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'No token provided'
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {

        if (err) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        const sql = 'SELECT id, name, email FROM users WHERE id = ?';

        db.query(sql, [decoded.id], (err, result) => {
            console.log('Decoded ID:', decoded.id)

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            if (result.length === 0) {
                return res.status(401).json({
                    message: 'User not found'
                });
            }

            req.user = result[0];

            next();
        });
    });
};
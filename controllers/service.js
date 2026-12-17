import db from '../config/db.js'

export const addService = (req,res) => {
    const {id} = req.params;
        const {app_type,price} = req.body
        const sql ='insert into appointment (id,app_type,price) values (?,?,?)'
        db.query(sql,[id,app_type,price],(err,result) => {
            if(err) {
             return   res.status(400).json({
                    message: `err ${err.message}`
                })
            }
            if(result.affectedRows === 0) {
                res.status(500).json({
                    message: 'This server not found'
                })
            }
            res.status(201).json({
                message: 'Created Service successfully!',
                appointmentId: result.insertId
            })
        })
}
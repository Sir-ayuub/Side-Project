import db from '../config/db.js'

export const addService = (req,res) => {
        const {service_type,price} = req.body
        const sql ='insert into service (service_type,price) values (?,?)'
        db.query(sql,[service_type,price],(err,result) => {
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
                message: 'Created Service successfully!'
            })
        })
}
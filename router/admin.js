import express from 'express'
import { protect } from '../middleware/protect.js';
import { authorize } from '../middleware/authorize.js';
const router = express.Router()

router.get('/dashboard', protect, authorize('Admin'),(req,res) => {
    res.json({
        message : `Welcome to the admin dashboard ${req.user.name}`
    })
})

export default router